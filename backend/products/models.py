from django.db import models
class Category(models.Model):
    name = models.CharField(max_length=128)
    slug = models.SlugField(unique=True)
    def __str__(self): return self.name
class Brand(models.Model):
    name = models.CharField(max_length=128)
    def __str__(self): return self.name
class Product(models.Model):
    sku = models.CharField(max_length=64, unique=True)
    name = models.CharField(max_length=255)
    category = models.ForeignKey(Category, on_delete=models.PROTECT, related_name='products')
    brand = models.ForeignKey(Brand, on_delete=models.SET_NULL, null=True, blank=True)
    description = models.TextField(blank=True)
    price = models.DecimalField(max_digits=12, decimal_places=2)
    stock_quantity = models.IntegerField(default=0)
    product_image1 = models.CharField(max_length=1024, blank=True)  # store S3 key or URL
    product_image2 = models.CharField(max_length=1024, blank=True)
    product_image3 = models.CharField(max_length=1024, blank=True)
    warranty = models.CharField(max_length=128, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    def __str__(self): return self.name
