from rest_framework import viewsets, filters
from django_filters.rest_framework import DjangoFilterBackend, FilterSet, RangeFilter
from .models import Product
from .serializers import ProductSerializer
from rest_framework.permissions import IsAuthenticatedOrReadOnly

class ProductFilter(FilterSet):
    price = RangeFilter(field_name='price')
    class Meta:
        model = Product
        fields = {'category': ['exact'], 'brand': ['exact'], 'price': ['gte','lte']}

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.select_related('category','brand').all().order_by('-created_at')
    serializer_class = ProductSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_class = ProductFilter
    search_fields = ['name','sku','description']
    ordering_fields = ['price','created_at']
