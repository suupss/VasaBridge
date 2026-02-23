
from djoser.serializers import UserCreateSerializer, UserSerializer
from rest_framework import serializers
from rest_framework import serializers
from .models import TranslationHistory


class UserCreateSer(UserCreateSerializer):
    class Meta(UserCreateSerializer.Meta):
        fields = ['id', 'username', 'password', 'email', 'first_name', 'last_name', 'phone_number']

        
class UserSer(UserSerializer):
    class Meta(UserSerializer.Meta):
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'phone_number']


class SimilaritySerializer(serializers.Serializer):
    input_text = serializers.CharField(max_length=1000)
    audio = serializers.FileField()


class TranslationSerializer(serializers.Serializer):
    input_text = serializers.CharField(max_length=1000)

    # Sam's
class TranslationHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = TranslationHistory
        fields = ['user','original_text', 'translated_text', 'created_at']

    # def create(self, validated_data):
    #     request = self.context['request']
    #     validated_data['user'] = request.user  # Set the user from the request context
    #     return super().create(validated_data)