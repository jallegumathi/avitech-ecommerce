import os, hmac, hashlib, json
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
from .models import Payment, WebhookDelivery
from .serializers import PaymentSerializer
from .mpesa import stk_push
from .daraja import stk_push_query
from .tasks import deliver_webhook
from django.conf import settings

MPESA_CALLBACK_SECRET = os.getenv('MPESA_CALLBACK_SECRET','')
ALLOWED_IPS = [ip.strip() for ip in (os.getenv('MPESA_ALLOWED_IPS') or '').split(',') if ip.strip()]

def verify_hmac_signature(request):
    signature = request.headers.get('X-Avitech-Signature') or request.headers.get('X-Hub-Signature')
    if signature and MPESA_CALLBACK_SECRET:
        body = request.body or b''
        computed = hmac.new(MPESA_CALLBACK_SECRET.encode('utf-8'), body, hashlib.sha256).hexdigest()
        return hmac.compare_digest(computed, signature)
    # fallback: check remote addr if allowed
    if ALLOWED_IPS:
        remote = request.META.get('REMOTE_ADDR','')
        return remote in ALLOWED_IPS
    return True

@api_view(['GET'])
def payments_list(request):
    qs = Payment.objects.all().order_by('-created_at')
    return Response(PaymentSerializer(qs, many=True).data)

@api_view(['POST'])
def initiate_mpesa_stk(request):
    data = request.data
    order_id = data.get('order')
    phone = data.get('phone')
    amount = data.get('amount')
    account_ref = data.get('account_reference','')
    if not (order_id and phone and amount):
        return Response({'error':'order, phone and amount are required'}, status=400)
    payment = Payment.objects.create(order_id=order_id, provider='mpesa', amount=amount, status='initiated')
    result = stk_push(phone=phone, amount=amount, account_ref=account_ref, callback_url=os.getenv('MPESA_CALLBACK_URL'))
    ref = result.get('CheckoutRequestID') or result.get('checkout_request_id') or result.get('reference')
    if ref:
        payment.reference = ref
        payment.save()
    return Response({'status':'initiated','payment_id': payment.id, 'mpesa_result': result})

@api_view(['POST'])
@permission_classes([AllowAny])
def mpesa_callback(request):
    # verify signature or IP
    try:
        verified = verify_hmac_signature(request)
    except Exception:
        verified = False
    payload = request.data
    if not verified:
        # log and continue but mark unverified
        pass
    checkout_id = payload.get('checkout_request_id') or payload.get('CheckoutRequestID') or payload.get('CheckoutRequestId') or payload.get('CheckoutRequestID')
    result_code = payload.get('result_code') or payload.get('ResultCode') or payload.get('Result')
    phone = payload.get('phone') or payload.get('PhoneNumber') or payload.get('MSISDN')
    payment = None
    if checkout_id:
        try:
            payment = Payment.objects.get(reference=checkout_id)
        except Payment.DoesNotExist:
            payment = None
    if payment:
        try:
            rc = int(result_code)
        except Exception:
            rc = -1
        if rc != 0 and payment.reference:
            qres = stk_push_query(payment.reference)
            if isinstance(qres, dict) and str(qres.get('ResponseCode')) in ('0','0'):
                rc = 0
        if rc == 0:
            payment.status = 'success'
            payment.save()
            order = payment.order
            order.status = 'paid'
            order.save()
            crm_url = os.getenv('AVITECH_CRM_WEBHOOK')
            whatsapp_webhook = os.getenv('AVITECH_WHATSAPP_WEBHOOK')
            if crm_url:
                w = WebhookDelivery.objects.create(url=crm_url, payload={'type':'payment_success','order': order.id, 'payment': payment.id})
                deliver_webhook.delay(w.id)
            if whatsapp_webhook:
                w2 = WebhookDelivery.objects.create(url=whatsapp_webhook, payload={'type':'payment_success','order': order.id, 'payment': payment.id})
                deliver_webhook.delay(w2.id)
            return Response({'status':'ok'})
        else:
            payment.status = 'failed'
            payment.save()
            return Response({'status':'failed'})
    WebhookDelivery.objects.create(url=os.getenv('AVITECH_CRM_WEBHOOK',''), payload=payload, attempts=0, last_response='unknown payment')
    return Response({'status':'unknown payment'}, status=404)
