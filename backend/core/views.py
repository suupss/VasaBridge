from rest_framework.generics import CreateAPIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from .serializers import SimilaritySerializer, TranslationSerializer, TranslationHistorySerializer
from .models import TranslationHistory
from rest_framework.views import APIView

from logic.similarity.main import compare_speech_similarity
from logic.text_to_audio.inference import text_to_speech
from logic.unicode.inference import predict_output


import os
import base64
from io import BytesIO
import librosa


class SimilarityAPIView(CreateAPIView):

    permission_classes = [IsAuthenticated]

    serializer_class = SimilaritySerializer

    def create(self, request, *args, **kwargs):
        
        serializer = self.get_serializer(data=request.data)

        if serializer.is_valid():
            input_text = serializer.validated_data['input_text']
            audio_file = serializer.validated_data['audio']

            audio_data = BytesIO()
            for chunk in audio_file.chunks():
                audio_data.write(chunk)
            audio_data.seek(0)

            try:
                results = compare_speech_similarity(audio_data, input_text)
            except Exception as e:
                return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

            return Response(results, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)



class TranslationAPIView(CreateAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = TranslationSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            input_text = serializer.validated_data['input_text']
            try:
                base64_audio = text_to_speech(input_text)
            except Exception as e:
                return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

            unicode_nepali = predict_output(input_text)
            
            translationhistory_data = {
                "user":request.user.id,
                "original_text": input_text,
                "translated_text": unicode_nepali,
                
            }
            translationhistoryserializer = TranslationHistorySerializer(data=translationhistory_data)
            translationhistoryserializer.is_valid(raise_exception= True)
            translationhistoryserializer.save()

            response_data = {
                "unicode_nepali": unicode_nepali,
                "audio_file": base64_audio
            }

            return Response(response_data, status=status.HTTP_200_OK)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)



class TranslationHistoryView(APIView):
    permission_classes = [IsAuthenticated]  # Ensure only authenticated users can access the endpoint

    def get(self, request):
        # Get the translation history for the authenticated user
        translations = TranslationHistory.objects.filter(user=request.user)
        serializer = TranslationHistorySerializer(translations, many=True)
        # print(serializer.data)
        return Response(serializer.data)


        