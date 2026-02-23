from django.contrib import admin
from django.urls import reverse
from django.utils.html import format_html
from .import models
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin

@admin.register(models.User)
class UserAdmin(BaseUserAdmin):
    list_display = ('username', 'email', 'phone_number', 'translation_count')

    def translation_count(self, obj):
        count = models.TranslationHistory.objects.filter(user=obj).count()
        url = reverse('admin:core_translationhistory_changelist')  # Replace 'appname' with your app name
        filtered_url = f"{url}?user__id__exact={obj.id}"
        return format_html('<a href="{}">{} Translation(s)</a>', filtered_url, count)

    translation_count.short_description = 'Translation Count'

@admin.register(models.TranslationHistory)
class TranslationHistoryAdmin(admin.ModelAdmin):
    list_display = ('user', 'original_text', 'translated_text', 'created_at')
    list_filter = ('user',)


