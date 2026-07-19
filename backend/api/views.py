from rest_framework import generics, permissions
from django.contrib.auth.models import User
from .serializers import UserSerializer, UserProfileSerializer, CommunityReportSerializer
from .models import UserProfile, ScanHistory, CommunityReport
from rest_framework.response import Response
from rest_framework.views import APIView
from .ml_services import detect_sms_scam, detect_whatsapp_scam, detect_email_phishing

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.AllowAny]

    def perform_create(self, serializer):
        user = serializer.save()
        password = self.request.data.get('password')
        if password:
            user.set_password(password)
            user.save()
        UserProfile.objects.create(user=user)

class UserProfileView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        profile, created = UserProfile.objects.get_or_create(user=request.user)
        serializer = UserProfileSerializer(profile)
        return Response(serializer.data)

class SMSScamDetectionView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        text = request.data.get('text', '')
        if not text:
            return Response({'error': 'No SMS text provided'}, status=400)
            
        result = detect_sms_scam(text)
        
        ScanHistory.objects.create(
            user=request.user,
            scan_type=ScanHistory.ScanType.SMS,
            risk_score=result['risk_score'],
            is_safe=not result['is_scam'],
            details={
                'input': text,
                'threat_category': result['threat_category'],
                'confidence': result['confidence_percent'],
                'explanation': result['ai_explanation'],
                'recommendation': result['safety_recommendation']
            }
        )
        
        return Response(result)

class WhatsAppScamDetectionView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        text = request.data.get('text', '')
        if not text:
            return Response({'error': 'No WhatsApp message provided'}, status=400)
            
        result = detect_whatsapp_scam(text)
        
        ScanHistory.objects.create(
            user=request.user,
            scan_type=ScanHistory.ScanType.WHATSAPP,
            risk_score=result['risk_score'],
            is_safe=not result['is_scam'],
            details={
                'input': text,
                'threat_category': result['threat_category'],
                'confidence': result['confidence_percent'],
                'explanation': result['ai_explanation'],
                'recommendation': result['safety_recommendation']
            }
        )
        
        return Response(result)

class EmailPhishingDetectionView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        data = request.data
        if not data.get('body') and not data.get('subject'):
            return Response({'error': 'Email content missing'}, status=400)
            
        from .ml_services import detect_email_phishing
        result = detect_email_phishing(data)
        
        ScanHistory.objects.create(
            user=request.user,
            scan_type=ScanHistory.ScanType.EMAIL,
            risk_score=result['risk_score'],
            is_safe=not result['is_scam'],
            details={
                'input': data.get('subject', ''),
                'threat_category': result['threat_category'],
                'confidence': result['confidence_percent'],
                'explanation': result['ai_explanation'],
                'recommendation': result['safety_recommendation']
            }
        )
        return Response(result)

class WebsitePhishingDetectionView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        url = request.data.get('url', '')
        if not url:
            return Response({'error': 'No URL provided'}, status=400)
            
        from .ml_services import detect_website_phishing
        result = detect_website_phishing(url)
        
        ScanHistory.objects.create(
            user=request.user,
            scan_type=ScanHistory.ScanType.WEBSITE,
            risk_score=result['risk_score'],
            is_safe=not result['is_scam'],
            details={
                'input': url,
                'threat_category': result['threat_category'],
                'confidence': result['confidence_percent'],
                'explanation': result['ai_explanation'],
                'recommendation': result['safety_recommendation']
            }
        )
        
        return Response(result)

class QRCodeScamDetectionView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        file = request.FILES.get('image')
        if not file:
            return Response({'error': 'No image provided'}, status=400)
            
        from .ml_services import detect_qr_scam
        result = detect_qr_scam(file)
        
        if 'error' in result:
            return Response(result, status=400)
            
        ScanHistory.objects.create(
            user=request.user,
            scan_type=ScanHistory.ScanType.QR,
            risk_score=result['risk_score'],
            is_safe=not result['is_scam'],
            details={
                'input': result.get('decoded_url', 'QR Code'),
                'threat_category': result['threat_category'],
                'confidence': result['confidence_percent'],
                'explanation': result['ai_explanation'],
                'recommendation': result['safety_recommendation']
            }
        )
        return Response(result)

class FakeUPIDetectionView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        file = request.FILES.get('image')
        if not file:
            return Response({'error': 'No image provided'}, status=400)
            
        from .ml_services import detect_fake_upi
        result = detect_fake_upi(file)
        
        if 'error' in result:
            return Response(result, status=400)
            
        ScanHistory.objects.create(
            user=request.user,
            scan_type='OTHER',
            risk_score=result['risk_score'],
            is_safe=not result['is_scam'],
            details={
                'input': 'UPI Screenshot',
                'threat_category': result['threat_category'],
                'confidence': result['confidence_percent'],
                'explanation': result['ai_explanation'],
                'recommendation': result['safety_recommendation']
            }
        )
        return Response(result)

class CommunityReportView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request):
        reports = CommunityReport.objects.all().order_by('-created_at')
        serializer = CommunityReportSerializer(reports, many=True)
        return Response(serializer.data)

    def post(self, request):
        data = request.data.copy()
        # Create without user initially, then attach user if authenticated
        serializer = CommunityReportSerializer(data=data)
        if serializer.is_valid():
            report = serializer.save()
            if request.user.is_authenticated:
                report.user = request.user
                report.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)

class UserAnalyticsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        history = ScanHistory.objects.filter(user=request.user).order_by('-created_at')
        total_scans = history.count()
        safe_scans = history.filter(is_safe=True).count()
        risky_scans = history.filter(is_safe=False).count()
        
        # Serialize the last 10 scans for timeline
        from .serializers import ScanHistorySerializer
        recent_scans = ScanHistorySerializer(history[:10], many=True).data

        return Response({
            'total_scans': total_scans,
            'safe_scans': safe_scans,
            'risky_scans': risky_scans,
            'recent_scans': recent_scans
        })

class CyberAssistantView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        query = request.data.get('query', '')
        if not query:
            return Response({'error': 'No query provided'}, status=400)
            
        from .ml_services import chat_with_assistant
        reply = chat_with_assistant(query)
        
        return Response({'reply': reply})
