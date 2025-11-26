import os, json
from payments.daraja import get_oauth_token, stk_push
def main():
    token, exp = get_oauth_token()
    print('Token:', token)
    if not token:
        print('No token - check credentials')
        return
    phone = os.getenv('INTEGRATION_TEST_PHONE','2547XXXXXXXX')
    amount = os.getenv('INTEGRATION_TEST_AMOUNT','1')
    callback = os.getenv('MPESA_CALLBACK_URL')
    res = stk_push(phone=phone, amount=amount, account_ref='TEST-REF', callback_url=callback)
    print('STK Push response:', json.dumps(res, indent=2))
if __name__ == '__main__':
    main()
