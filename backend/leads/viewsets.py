from rest_framework import viewsets
from .models import Lead
from .serializers import LeadSerializer
from rest_framework.permissions import AllowAny

class LeadViewSet(viewsets.ModelViewSet):
    queryset = Lead.objects.all().order_by('-created_at')
    serializer_class = LeadSerializer
    permission_classes = [AllowAny]
