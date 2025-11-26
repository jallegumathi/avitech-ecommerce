from celery import shared_task
import requests, time
from .models import WebhookDelivery
from django.utils import timezone
from datetime import timedelta

@shared_task(bind=True, max_retries=5, default_retry_delay=60)
def deliver_webhook(self, webhook_id):
    try:
        w = WebhookDelivery.objects.get(id=webhook_id)
    except WebhookDelivery.DoesNotExist:
        return {'error':'not found'}
    payload = w.payload
    url = w.url
    attempts = w.attempts or 0
    try:
        r = requests.post(url, json=payload, timeout=10)
        w.attempts = attempts + 1
        w.last_response = f"{r.status_code} {r.text[:200]}"
        if 200 <= r.status_code < 300:
            w.delivered = True
            w.save()
            return {'status':'delivered','code': r.status_code}
        else:
            w.save()
            raise Exception(f'Non-2xx: {r.status_code}')
    except Exception as exc:
        w.attempts = attempts + 1
        w.last_response = str(exc)[:1000]
        w.save()
        raise self.retry(exc=exc)

@shared_task
def retry_stuck_webhooks():
    cutoff = timezone.now() - timedelta(minutes=1)
    qs = WebhookDelivery.objects.filter(delivered=False, attempts__lt=5, created_at__lt=cutoff)
    for w in qs:
        try:
            r = requests.post(w.url, json=w.payload, timeout=10)
            w.attempts += 1
            w.last_response = f"{r.status_code} {r.text[:500]}"
            if 200 <= r.status_code < 300:
                w.delivered = True
            w.save()
        except Exception as exc:
            w.attempts += 1
            w.last_response = str(exc)[:1000]
            w.save()

@shared_task
def cleanup_old_webhooks():
    cutoff = timezone.now() - timedelta(days=30)
    WebhookDelivery.objects.filter(delivered=True, created_at__lt=cutoff).delete()
