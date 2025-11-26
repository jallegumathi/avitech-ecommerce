from rest_framework import serializers
from .models import Order, OrderItem
from products.serializers import ProductSerializer
from products.models import Product

class OrderItemSerializer(serializers.ModelSerializer):
    product = serializers.PrimaryKeyRelatedField(queryset=Product.objects.all())
    class Meta:
        model = OrderItem
        fields = ['id','product','quantity','unit_price']

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)
    class Meta:
        model = Order
        fields = ['id','customer_name','customer_email','status','total','created_at','items']
        read_only_fields = ['status','total','created_at']

    def create(self, validated_data):
        items_data = validated_data.pop('items', [])
        order = Order.objects.create(**validated_data)
        total = 0
        for it in items_data:
            product = it['product']
            unit_price = getattr(product, 'price', it.get('unit_price', 0))
            qty = it['quantity']
            OrderItem.objects.create(order=order, product=product, quantity=qty, unit_price=unit_price)
            total += float(unit_price) * int(qty)
        order.total = total
        order.save()
        return order
