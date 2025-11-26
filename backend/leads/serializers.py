from rest_framework import serializers
from .models import Lead
class LeadSerializer(serializers.ModelSerializer):
    class Meta:
        model = Lead
        fields = ['id','name','email','phone','subject','message','created_at']
        read_only_fields = ['created_at']
