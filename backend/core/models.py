from django.db import models
from django.contrib.auth.models import AbstractUser
# from django.contrib.auth.models import User

class User(AbstractUser):
    phone_number = models.CharField(max_length = 255)
         
    def __str__(self):
        return self.username
# Sam's
class TranslationHistory(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)  # Optional: Track the user who made the translation
    original_text = models.TextField()  # Store the original Nepali text
    translated_text = models.TextField()  # Store the translated Unicode text
    created_at = models.DateTimeField(auto_now=True)  # Timestamp for the translation

    def __str__(self):
        return f"{self.user.username} on {self.created_at}"
