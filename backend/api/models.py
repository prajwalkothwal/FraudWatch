from django.db import models
from django.contrib.auth.models import User

class Role(models.TextChoices):
    USER = 'USER', 'Common User'
    ADMIN = 'ADMIN', 'Administrator'
    MODERATOR = 'MODERATOR', 'Moderator'

class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    role = models.CharField(max_length=20, choices=Role.choices, default=Role.USER)
    weekly_cyber_score = models.IntegerField(default=100)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.role}"

class ScanHistory(models.Model):
    class ScanType(models.TextChoices):
        SMS = 'SMS'
        WHATSAPP = 'WHATSAPP'
        EMAIL = 'EMAIL'
        WEBSITE = 'WEBSITE'
        QR = 'QR'
        UPI_SCREENSHOT = 'UPI'

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='scans')
    scan_type = models.CharField(max_length=20, choices=ScanType.choices)
    risk_score = models.FloatField()
    is_safe = models.BooleanField()
    details = models.JSONField(default=dict)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.scan_type} scan by {self.user.username} at {self.created_at}"

class CommunityReport(models.Model):
    class ReportType(models.TextChoices):
        PHONE = 'PHONE'
        URL = 'URL'
        UPI = 'UPI'
        EMAIL = 'EMAIL'
        TEXT = 'TEXT'

    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='reports')
    report_type = models.CharField(max_length=20, choices=ReportType.choices)
    content = models.TextField()
    description = models.TextField(blank=True)
    is_verified = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Report {self.id}: {self.report_type} by {self.user.username if self.user else 'Anonymous'}"

class AuditLog(models.Model):
    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)
    action = models.CharField(max_length=255)
    timestamp = models.DateTimeField(auto_now_add=True)
    ip_address = models.GenericIPAddressField(null=True, blank=True)

    def __str__(self):
        return f"{self.user.username if self.user else 'System'} - {self.action} at {self.timestamp}"
