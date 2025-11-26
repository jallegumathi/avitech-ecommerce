import os
import boto3
from botocore.exceptions import ClientError
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from rest_framework.response import Response
from rest_framework import status

@api_view(['POST'])
@permission_classes([IsAuthenticatedOrReadOnly])
def presign_upload(request):
    USE_S3 = os.getenv('USE_S3','False') == 'True'
    if not USE_S3:
        return Response({'error':'S3 not enabled'}, status=status.HTTP_400_BAD_REQUEST)
    filename = request.data.get('filename')
    content_type = request.data.get('content_type','application/octet-stream')
    if not filename:
        return Response({'error':'filename required'}, status=status.HTTP_400_BAD_REQUEST)
    bucket = os.getenv('AWS_STORAGE_BUCKET_NAME')
    region = os.getenv('AWS_S3_REGION_NAME') or None
    s3 = boto3.client('s3', aws_access_key_id=os.getenv('AWS_ACCESS_KEY_ID'), aws_secret_access_key=os.getenv('AWS_SECRET_ACCESS_KEY'), endpoint_url=os.getenv('AWS_S3_ENDPOINT_URL') or None, region_name=region)
    key = f'products/{int(time.time())}_{filename}'
    try:
        fields = {"Content-Type": content_type}
        conditions = [{"Content-Type": content_type}, ["content-length-range", 1, 10 * 1024 * 1024]]
        presigned = s3.generate_presigned_post(bucket, key, Fields=fields, Conditions=conditions, ExpiresIn=3600)
        return Response({'url': presigned['url'], 'fields': presigned['fields'], 'key': key})
    except ClientError as e:
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
