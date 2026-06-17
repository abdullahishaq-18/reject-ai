from rest_framework import serializers


class ExcuseSerializer(serializers.Serializer):
    scenario = serializers.CharField(max_length=500)
