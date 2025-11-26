import os, time, base64, requests
from django.core.cache import cache
MPESA_ENV = os.getenv('MPESA_ENV','sandbox')
CONSUMER_KEY = os.getenv('MPESA_CONSUMER_KEY')
CONSUMER_SECRET = os.getenv('MPESA_CONSUMER_SECRET')
SHORTCODE = os.getenv('MPESA_SHORTCODE')
PASSKEY = os.getenv('MPESA_PASSKEY')
OAUTH_URLS = {'sandbox':'https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials','production':'https://api.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials'}
STK_URLS = {'sandbox':'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest','production':'https://api.safaricom.co.ke/mpesa/stkpush/v1/processrequest'}
QUERY_URLS = {'sandbox':'https://sandbox.safaricom.co.ke/mpesa/stkpushquery/v1/query','production':'https://api.safaricom.co.ke/mpesa/stkpushquery/v1/query'}

def get_oauth_token(force_refresh=False):
    cache_key = 'mpesa_oauth_token'
    if not force_refresh:
        cached = cache.get(cache_key)
        if cached:
            return cached.get('token'), cached.get('expires_at')
    if not CONSUMER_KEY or not CONSUMER_SECRET:
        return None, None
    url = OAUTH_URLS.get(MPESA_ENV)
    r = requests.get(url, auth=(CONSUMER_KEY, CONSUMER_SECRET), timeout=10)
    r.raise_for_status()
    data = r.json()
    token = data.get('access_token')
    expires_in = int(data.get('expires_in',3600))
    expires_at = int(time.time()) + expires_in - 10
    cache.set(cache_key, {'token': token, 'expires_at': expires_at}, expires_in)
    return token, expires_at

def stk_push(phone, amount, account_ref, callback_url=None):
    token, _ = get_oauth_token()
    if not token:
        return {'error':'no_token'}
    url = STK_URLS.get(MPESA_ENV)
    timestamp = time.strftime('%Y%m%d%H%M%S')
    password = base64.b64encode(f"{SHORTCODE}{PASSKEY}{timestamp}".encode()).decode()
    headers = {'Authorization':f'Bearer {token}','Content-Type':'application/json'}
    payload = {"BusinessShortCode": SHORTCODE, "Password": password, "Timestamp": timestamp, "TransactionType":"CustomerPayBillOnline", "Amount":str(amount), "PartyA": phone, "PartyB": SHORTCODE, "PhoneNumber": phone, "CallBackURL": callback_url or os.getenv('MPESA_CALLBACK_URL'), "AccountReference": account_ref, "TransactionDesc": "Payment"}
    r = requests.post(url, json=payload, headers=headers, timeout=15)
    return r.json()

def stk_push_query(checkout_request_id):
    token, _ = get_oauth_token()
    if not token:
        return {'error':'no_token'}
    url = QUERY_URLS.get(MPESA_ENV)
    timestamp = time.strftime('%Y%m%d%H%M%S')
    password = base64.b64encode(f"{SHORTCODE}{PASSKEY}{timestamp}".encode()).decode()
    headers = {'Authorization':f'Bearer {token}','Content-Type':'application/json'}
    payload = {"BusinessShortCode": SHORTCODE, "Password": password, "Timestamp": timestamp, "CheckoutRequestID": checkout_request_id}
    r = requests.post(url, json=payload, headers=headers, timeout=15)
    return r.json()
