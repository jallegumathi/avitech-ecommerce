from django.urls import path
from .views import presign_upload
urlpatterns = [path('presign/', presign_upload)]
