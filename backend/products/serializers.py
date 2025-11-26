from rest_framework import serializers
from .models import Category, Brand, Product
from django.conf import settings

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id','name','slug']

class BrandSerializer(serializers.ModelSerializer):
    class Meta:
        model = Brand
        fields = ['id','name']

class ProductSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    brand = BrandSerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(queryset=Category.objects.all(), source='category', write_only=True, required=False)
    brand_id = serializers.PrimaryKeyRelatedField(queryset=Brand.objects.all(), source='brand', write_only=True, required=False)
    product_image1_url = serializers.SerializerMethodField()
    product_image2_url = serializers.SerializerMethodField()
    product_image3_url = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = ['id','sku','name','description','price','stock_quantity','warranty','category','brand','category_id','brand_id','product_image1','product_image2','product_image3','product_image1_url','product_image2_url','product_image3_url','created_at']

    def get_full_url(self, value):
        if not value:
            return ''
        if settings.USE_S3 and settings.AWS_STORAGE_BUCKET_NAME:
            return f'https://{settings.AWS_STORAGE_BUCKET_NAME}.s3.amazonaws.com/{value}'
        # otherwise assume MEDIA_URL is absolute or relative; return as-is
        return value

    def get_product_image1_url(self, obj):
        return self.get_full_url(obj.product_image1)
    def get_product_image2_url(self, obj):
        return self.get_full_url(obj.product_image2)
    def get_product_image3_url(self, obj):
        return self.get_full_url(obj.product_image3)
