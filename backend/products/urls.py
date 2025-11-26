from django.urls import path, include
from rest_framework import routers
from .viewsets import ProductViewSet
router = routers.DefaultRouter()
router.register(r'', ProductViewSet, basename='product')
urlpatterns = [path('', include(router.urls))]
