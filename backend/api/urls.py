from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import RegisterView, UserProfileView, SMSScamDetectionView, WhatsAppScamDetectionView, EmailPhishingDetectionView, WebsitePhishingDetectionView, QRCodeScamDetectionView, FakeUPIDetectionView, CyberAssistantView, CommunityReportView, UserAnalyticsView

urlpatterns = [
    path('auth/login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('auth/register/', RegisterView.as_view(), name='register'),
    path('auth/me/', UserProfileView.as_view(), name='me'),
    path('scan/sms/', SMSScamDetectionView.as_view(), name='scan_sms'),
    path('scan/whatsapp/', WhatsAppScamDetectionView.as_view(), name='scan_whatsapp'),
    path('scan/email/', EmailPhishingDetectionView.as_view(), name='scan_email'),
    path('scan/website/', WebsitePhishingDetectionView.as_view(), name='scan_website'),
    path('scan/qr/', QRCodeScamDetectionView.as_view(), name='scan_qr'),
    path('scan/upi/', FakeUPIDetectionView.as_view(), name='scan_upi'),
    path('scan/chat/', CyberAssistantView.as_view(), name='scan_chat'),
    path('community/', CommunityReportView.as_view(), name='community_reports'),
    path('analytics/', UserAnalyticsView.as_view(), name='analytics'),
]
