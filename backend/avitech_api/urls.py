from django.contrib import admin
from django.urls import path, include
from rest_framework import routers
from products.viewsets import ProductViewSet
router = routers.DefaultRouter()
router.register(r'products', ProductViewSet, basename='product')
urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include((router.urls, 'api'))),
    path('api/orders/', include('orders.urls')),
    path('api/payments/', include('payments.urls')),
    path('api/leads/', include('leads.urls')),
    path('api/content/', include('content.urls')),
    path('api/uploads/', include('uploads.urls')),
]
