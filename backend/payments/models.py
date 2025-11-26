from django.db import models
from orders.models import Order
class Payment(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='payments')
    provider = models.CharField(max_length=64)
    reference = models.CharField(max_length=128, blank=True)
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    status = models.CharField(max_length=32, default='initiated')
    created_at = models.DateTimeField(auto_now_add=True)
class WebhookDelivery(models.Model):
    url = models.URLField()
    payload = models.JSONField()
    attempts = models.IntegerField(default=0)
    last_response = models.TextField(blank=True)
    delivered = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
