from django.urls import path
from . import views
urlpatterns = [
    path('', views.payments_list),
    path('mpesa/initiate/', views.initiate_mpesa_stk),
    path('mpesa/callback/', views.mpesa_callback),
]
