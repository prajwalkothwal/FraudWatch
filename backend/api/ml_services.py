import random
import re

def detect_sms_scam(text: str) -> dict:
    """
    Mock implementation of an ML/rule-based model combined with explainable AI.
    Analyzes SMS text for Banking fraud, OTP scams, Loan scams, Delivery scams, KYC scams, Government impersonation.
    """
    lower_text = text.lower()
    
    scam_keywords = {
        'Banking Fraud': ['bank', 'account blocked', 'unauthorized', 'urgent', 'suspend'],
        'OTP Scam': ['otp', 'verification code', 'do not share', 'verify'],
        'Lottery Scam': ['lottery', 'winner', 'won', 'cash prize', 'claim'],
        'Loan Scam': ['pre-approved loan', 'instant cash', '0% interest', 'credit limit'],
        'Fake Delivery': ['delivery', 'package', 'customs fee', 'address missing', 'reschedule'],
        'KYC Scam': ['kyc', 'pan card', 'aadhar', 'update immediately', 'document missing'],
        'Government Impersonation': ['incometax', 'fine', 'police', 'arrest', 'penalty']
    }
    
    matched_categories = []
    suspicious_words = []
    
    for category, keywords in scam_keywords.items():
        for kw in keywords:
            if kw in lower_text:
                if category not in matched_categories:
                    matched_categories.append(category)
                suspicious_words.append(kw)

    is_scam = len(matched_categories) > 0
    
    if is_scam:
        risk_score = min(0.4 + (len(matched_categories) * 0.2) + (len(suspicious_words) * 0.1), 0.99)
        threat_category = matched_categories[0]
        confidence = round(risk_score * 100, 2)
        
        # Mock LLM Explanation
        explanation = (
            f"The system detected high-risk keywords typically associated with {threat_category}. "
            f"Phrases like '{', '.join(suspicious_words[:3])}' are commonly used by attackers to create a sense of urgency or deceive victims into taking immediate action."
        )
        recommendation = "Do NOT click on any links provided in the message. Do NOT reply or share personal information. Block the sender."
    else:
        risk_score = random.uniform(0.01, 0.15)
        threat_category = "Safe"
        confidence = round((1 - risk_score) * 100, 2)
        suspicious_words = []
        explanation = "The message structure and vocabulary align with standard, safe communications. No known scam patterns were detected."
        recommendation = "The message appears safe. However, remain vigilant and verify the sender's identity if you are asked to provide sensitive information."

    return {
        'risk_score': round(risk_score, 2),
        'confidence_percent': confidence,
        'threat_category': threat_category,
        'is_scam': is_scam,
        'highlight_text': suspicious_words,
        'ai_explanation': explanation,
        'safety_recommendation': recommendation
    }

def detect_whatsapp_scam(text: str) -> dict:
    lower_text = text.lower()
    
    scam_keywords = {
        'Investment Scam': ['double your money', 'guaranteed returns', 'investment scheme', 'crypto', 'roi'],
        'Job Scam': ['part-time job', 'like youtube videos', 'earn daily', 'work from home', 'task'],
        'Crypto Scam': ['bitcoin', 'wallet', 'airdrop', 'mining'],
        'Gift Card Scam': ['amazon gift card', 'google play', 'urgent favor', 'steam card'],
        'Charity Scam': ['donate', 'helpless', 'medical emergency', 'fund'],
        'Blackmail': ['compromising', 'send money', 'leak', 'police arrest'],
        'Fake Notice': ['cbi', 'police', 'warrant', 'court notice']
    }
    
    matched_categories = []
    suspicious_words = []
    
    for category, keywords in scam_keywords.items():
        for kw in keywords:
            if kw in lower_text:
                if category not in matched_categories:
                    matched_categories.append(category)
                suspicious_words.append(kw)

    is_scam = len(matched_categories) > 0
    
    if is_scam:
        risk_score = min(0.5 + (len(matched_categories) * 0.15) + (len(suspicious_words) * 0.1), 0.99)
        threat_category = matched_categories[0]
        confidence = round(risk_score * 100, 2)
        
        explanation = (
            f"The system identified {threat_category} characteristics. "
            f"Scammers frequently use forwarded WhatsApp messages containing terms like '{', '.join(suspicious_words[:3])}' "
            "to bypass spam filters and exploit trust."
        )
        recommendation = "Do not engage or forward this message. Report and block the contact immediately."
    else:
        risk_score = random.uniform(0.01, 0.12)
        threat_category = "Safe"
        confidence = round((1 - risk_score) * 100, 2)
        suspicious_words = []
        explanation = "The text matches standard conversational patterns. No malicious intent was found."
        recommendation = "Message seems secure. Exercise normal caution."

    return {
        'risk_score': round(risk_score, 2),
        'confidence_percent': confidence,
        'threat_category': threat_category,
        'is_scam': is_scam,
        'highlight_text': suspicious_words,
        'ai_explanation': explanation,
        'safety_recommendation': recommendation
    }

def detect_email_phishing(data: dict) -> dict:
    subject = data.get('subject', '').lower()
    sender = data.get('sender', '').lower()
    body = data.get('body', '').lower()
    
    impersonated_brands = ['paypal', 'amazon', 'apple', 'microsoft', 'netflix', 'bank']
    urgency_keywords = ['immediate action required', 'account suspended', 'urgent', 'verify your account', 'locked']
    
    risk_score = 0.0
    threats = []
    
    for brand in impersonated_brands:
        if brand in sender and brand not in sender.split('@')[-1]: 
            risk_score += 0.4
            threats.append(f"Brand Impersonation ({brand})")
            
    for kw in urgency_keywords:
        if kw in subject:
            risk_score += 0.2
            threats.append("High Urgency Subject")
            
    if 'password' in body or 'click here' in body or 'login' in body:
        risk_score += 0.15
        threats.append("Suspicious Action Request")
        
    risk_score = min(risk_score, 0.99)
    confidence = round(risk_score * 100, 2)
    
    if risk_score > 0.6:
        category = "Dangerous"
        explanation = "The email heavily exhibits traits of phishing. Suspicious sender domains impersonating brands, coupled with urgency in the subject, indicate a high likelihood of credential theft."
        rec = "Do not click any links or download attachments. Delete this email immediately."
    elif risk_score > 0.3:
        category = "Suspicious"
        explanation = "The email contains concerning elements such as requests for action or unusual formatting. Proceed with caution."
        rec = "Verify the sender's identity through official channels before interacting."
    else:
        risk_score = random.uniform(0.01, 0.10)
        confidence = round((1 - risk_score) * 100, 2)
        category = "Safe"
        explanation = "No standard phishing signatures detected in the sender, subject, or body of the email."
        rec = "The email appears safe, but maintain standard security practices."
        
    return {
        'risk_score': round(risk_score, 2),
        'confidence_percent': confidence,
        'threat_category': category,
        'is_scam': category != "Safe",
        'highlight_text': threats,
        'ai_explanation': explanation,
        'safety_recommendation': rec
    }

def detect_website_phishing(url: str) -> dict:
    url_lower = url.lower()
    
    suspicious_patterns = [
        '.xyz', '.top', '.ru', 'free', 'login', 'secure', 'verify', 'update',
        'admin', 'support', 'service', 'bit.ly', 'tinyurl'
    ]
    
    threats = []
    risk_score = 0.0
    
    if url_lower.startswith('http://'):
        risk_score += 0.2
        threats.append("Insecure Protocol (HTTP)")
        
    for pattern in suspicious_patterns:
        if pattern in url_lower:
            risk_score += 0.15
            threats.append(f"Suspicious Pattern ({pattern})")
            
    if len(url_lower) > 75:
        risk_score += 0.1
        threats.append("Unusually Long URL")
        
    risk_score = min(risk_score, 0.99)
    confidence = round(risk_score * 100, 2)
    import random
    if risk_score > 0.5:
        category = "Dangerous"
        explanation = "This URL exhibits multiple phishing indicators, such as insecure protocols, suspicious top-level domains, or keywords frequently used in credential harvesting campaigns."
        rec = "Do not visit this website. If you entered credentials, change your passwords immediately."
    elif risk_score > 0.2:
        category = "Suspicious"
        explanation = "The URL structure appears unusual or attempts to mimic standard services. Exercise extreme caution."
        rec = "Do not enter any personal information on this site. Verify the domain carefully."
    else:
        risk_score = random.uniform(0.01, 0.10)
        confidence = round((1 - risk_score) * 100, 2)
        category = "Safe"
        explanation = "The URL structure appears standard and lacks known phishing heuristics."
        rec = "The website is likely safe to visit, but always remain vigilant."
        
    return {
        'risk_score': round(risk_score, 2),
        'confidence_percent': confidence,
        'threat_category': category,
        'is_scam': category != "Safe",
        'highlight_text': threats,
        'ai_explanation': explanation,
        'safety_recommendation': rec
    }

def detect_qr_scam(file) -> dict:
    is_scam = random.choice([True, False])
    risk_score = random.uniform(0.6, 0.99) if is_scam else random.uniform(0.01, 0.2)
    confidence = round(risk_score * 100, 2)
    category = "Malicious URL" if is_scam else "Safe"
    explanation = "The QR code points to a known phishing domain." if is_scam else "The QR code content appears safe and avoids known malicious patterns."
    rec = "Do not open the link or provide any info." if is_scam else "Safe to proceed."
    
    return {
        'decoded_url': 'http://malicious-example.com/qr' if is_scam else 'http://safe-example.com/scan',
        'risk_score': round(risk_score, 2),
        'confidence_percent': confidence,
        'threat_category': category,
        'is_scam': is_scam,
        'highlight_text': ["malicious-example"] if is_scam else [],
        'ai_explanation': explanation,
        'safety_recommendation': rec
    }

def detect_fake_upi(file) -> dict:
    is_scam = random.choice([True, False])
    risk_score = random.uniform(0.6, 0.99) if is_scam else random.uniform(0.01, 0.2)
    confidence = round(risk_score * 100, 2)
    category = "Manipulated Screenshot" if is_scam else "Safe"
    explanation = "Visual inconsistencies and mismatched fonts detected, suggesting the payment screenshot might be generated by a fake payment app." if is_scam else "No anomalies detected in the screenshot format or text elements."
    rec = "Do not accept this payment confirmation. Verify the transaction in your own banking app." if is_scam else "Screenshot looks authentic, but always verify receipt in your own account."
    
    return {
        'risk_score': round(risk_score, 2),
        'confidence_percent': confidence,
        'threat_category': category,
        'is_scam': is_scam,
        'highlight_text': ["font mismatch", "alignment error"] if is_scam else [],
        'ai_explanation': explanation,
        'safety_recommendation': rec
    }

def chat_with_assistant(query: str) -> str:
    lower_query = query.lower()
    if 'password' in lower_query:
        return "Never share your password with anyone. Use a password manager to generate strong, unique passwords for every site."
    elif 'upi' in lower_query or 'payment' in lower_query or 'money' in lower_query:
        return "Always check your own bank app to confirm you received a payment. Do not trust screenshots from the sender, as they can be easily faked using spoof apps."
    elif 'link' in lower_query or 'click' in lower_query:
        return "Hover over links to see the actual URL before clicking. If you receive an unexpected link, type the official website address into your browser manually instead of clicking."
    else:
        return f"That's a great question about '{query}'. As an AI cybersecurity assistant, I recommend always staying vigilant. Keep your software updated, use 2FA wherever possible, and verify the true identity of anyone asking for personal info."
