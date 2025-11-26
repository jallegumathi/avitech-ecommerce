from rest_framework import routers
from .viewsets import LeadViewSet
from django.urls import path, include
router = routers.DefaultRouter()
router.register(r'', LeadViewSet, basename='lead')
urlpatterns = [path('', include(router.urls))]
