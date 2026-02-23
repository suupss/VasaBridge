from django.urls import path
from .views import SimilarityAPIView, TranslationAPIView, TranslationHistoryView

urlpatterns = [
    path('similarity/', SimilarityAPIView.as_view(), name='similarity'),
    path('translationhistory/', TranslationHistoryView.as_view(), name='translationhistory'),
    path('translation/', TranslationAPIView.as_view(), name='translation')
] 
