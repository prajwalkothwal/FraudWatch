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
    lower_query = query.lower().strip()

    # --- Casual / Conversational Messages ---
    # Detect greetings, acknowledgements, farewells, and filler words
    # that are clearly NOT cybersecurity questions.
    casual_greetings = ['hi', 'hello', 'hey', 'hola', 'howdy', 'sup', 'yo']
    casual_farewells = ['bye', 'goodbye', 'see you', 'take care', 'later', 'good night', 'gn']
    casual_thanks = ['thank', 'thanks', 'thx', 'ty', 'thank you', 'appreciate']
    casual_acks = ['ok', 'okay', 'k', 'alright', 'got it', 'understood', 'sure', 'fine',
                   'cool', 'nice', 'great', 'awesome', 'good', 'perfect', 'noted', 'right',
                   'yep', 'yup', 'yes', 'no', 'nope', 'nah', 'hmm', 'hm', 'ah', 'oh',
                   'i see', 'makes sense', 'interesting', 'wow', 'lol', 'haha', 'bruh']
    casual_about = ["how are you", "what's up", "what are you", "who are you",
                    "who made you", "what can you do", "your name", "what is your name",
                    "are you a bot", "are you ai", "are you real"]

    # Check for exact or near-exact casual matches
    if lower_query in casual_acks or lower_query.rstrip('.!') in casual_acks:
        return "👍 Alright! If you have any questions about online safety or cybersecurity, feel free to ask anytime."

    for greet in casual_greetings:
        if lower_query == greet or lower_query.startswith(greet + ' ') or lower_query.startswith(greet + '!'):
            return "Hello! 👋 I'm FraudWatch AI, your cybersecurity assistant. Ask me anything about staying safe online — phishing, scams, passwords, privacy, or any digital threat."

    for farewell in casual_farewells:
        if farewell in lower_query:
            return "Goodbye! Stay safe online. Remember: never share OTPs, use strong passwords, and think before you click. 🛡️"

    for thank in casual_thanks:
        if thank in lower_query:
            return "You're welcome! 😊 Stay vigilant and don't hesitate to ask if you ever encounter something suspicious online."

    for about in casual_about:
        if about in lower_query:
            return ("I'm FraudWatch AI — a cybersecurity assistant built to help you identify scams, phishing attempts, "
                    "and online fraud. I can answer questions about password safety, UPI fraud, phishing emails, "
                    "suspicious links, social engineering, and much more. Just ask away!")

    # --- Cybersecurity Knowledge Base ---
    knowledge = [
        {
            'keywords': ['password', 'passwd', 'passphrase', 'credential'],
            'response': ("🔐 **Password Safety Tips:**\n"
                         "• Never share your password with anyone — no legitimate service will ask for it.\n"
                         "• Use a password manager (like Bitwarden or 1Password) to generate and store strong, unique passwords.\n"
                         "• Enable Two-Factor Authentication (2FA) on all critical accounts.\n"
                         "• Avoid using personal info (birthdates, pet names) in passwords.\n"
                         "• A strong password is 12+ characters with a mix of upper/lowercase, numbers, and symbols.")
        },
        {
            'keywords': ['upi', 'payment', 'gpay', 'phonepe', 'paytm', 'google pay', 'bhim'],
            'response': ("💳 **UPI & Payment Safety:**\n"
                         "• Always verify transactions in YOUR OWN banking app — never trust screenshots.\n"
                         "• Scammers use fake payment apps that generate convincing but bogus confirmation screens.\n"
                         "• Never share your UPI PIN with anyone. No bank or app will ever ask for it.\n"
                         "• Be wary of 'collect requests' from unknown UPI IDs.\n"
                         "• If someone sends you money 'by mistake' and asks for a refund, verify with your bank first.")
        },
        {
            'keywords': ['link', 'click', 'url', 'website', 'domain', 'redirect'],
            'response': ("🔗 **Link & URL Safety:**\n"
                         "• Hover over links to preview the actual URL before clicking.\n"
                         "• Watch for misspelled domains (e.g., 'amaz0n.com', 'paypa1.com').\n"
                         "• Shortened URLs (bit.ly, tinyurl) can hide malicious destinations — use a URL expander to check.\n"
                         "• If you receive an unexpected link, type the official website address into your browser manually.\n"
                         "• Look for HTTPS, but remember that HTTPS alone doesn't guarantee a site is safe.")
        },
        {
            'keywords': ['phishing', 'phish', 'fake email', 'spoofed', 'impersonat'],
            'response': ("🎣 **Phishing Awareness:**\n"
                         "• Phishing emails often create urgency ('Your account will be suspended!').\n"
                         "• Check the sender's FULL email address — not just the display name.\n"
                         "• Never download attachments from unknown senders.\n"
                         "• Legitimate companies won't ask for sensitive info via email.\n"
                         "• Report suspected phishing to your email provider and the impersonated company.")
        },
        {
            'keywords': ['scam', 'fraud', 'con', 'cheat', 'trick', 'fake'],
            'response': ("🚨 **General Scam Awareness:**\n"
                         "• If an offer sounds too good to be true, it almost certainly is.\n"
                         "• Scammers prey on emotions — urgency, fear, greed, and sympathy.\n"
                         "• Never send money to someone you've only met online.\n"
                         "• Verify identities through official channels, not through links or numbers provided in the message.\n"
                         "• Report scams to cybercrime.gov.in or your local cyber cell.")
        },
        {
            'keywords': ['otp', 'one time', 'verification code', 'verify'],
            'response': ("🔢 **OTP Safety:**\n"
                         "• NEVER share your OTP with anyone — not even someone claiming to be from your bank.\n"
                         "• OTPs are meant for YOUR eyes only. Sharing them gives attackers full account access.\n"
                         "• If you receive an OTP you didn't request, someone may be trying to access your account — change your password immediately.\n"
                         "• Banks and services will NEVER call and ask for your OTP.")
        },
        {
            'keywords': ['vpn', 'proxy', 'tor', 'anonymity', 'anonymous', 'privacy', 'private'],
            'response': ("🛡️ **Privacy & VPN:**\n"
                         "• A VPN encrypts your internet traffic, protecting you on public Wi-Fi.\n"
                         "• Choose reputable VPN providers — free VPNs often sell your data.\n"
                         "• VPNs don't make you completely anonymous; they're one layer of protection.\n"
                         "• Review app permissions regularly and revoke unnecessary access.\n"
                         "• Use private/incognito browsing for sensitive searches.")
        },
        {
            'keywords': ['malware', 'virus', 'ransomware', 'trojan', 'worm', 'spyware', 'adware', 'keylogger'],
            'response': ("🦠 **Malware Protection:**\n"
                         "• Keep your operating system and all software updated to patch vulnerabilities.\n"
                         "• Don't download software or APKs from unofficial sources.\n"
                         "• Use a reputable antivirus and keep it updated.\n"
                         "• Be cautious of email attachments (especially .exe, .zip, .docm files).\n"
                         "• Ransomware tip: maintain regular offline backups of important data.")
        },
        {
            'keywords': ['social engineering', 'impersonat', 'pretexting', 'baiting', 'tailgating', 'manipulat'],
            'response': ("🎭 **Social Engineering:**\n"
                         "• Attackers manipulate human psychology rather than exploiting technical flaws.\n"
                         "• Be skeptical of unsolicited calls claiming to be tech support, bank officials, or government agencies.\n"
                         "• Verify identities independently — call the official number from the company's website.\n"
                         "• Don't let urgency pressure you into making hasty decisions.\n"
                         "• Even friends'/family's accounts can be compromised — verify unusual requests.")
        },
        {
            'keywords': ['2fa', 'two factor', 'mfa', 'multi factor', 'authenticator', 'totp'],
            'response': ("🔑 **Two-Factor Authentication (2FA):**\n"
                         "• Always enable 2FA on important accounts (email, banking, social media).\n"
                         "• Authenticator apps (Google Authenticator, Authy) are more secure than SMS-based 2FA.\n"
                         "• Save your backup/recovery codes in a secure offline location.\n"
                         "• Hardware keys (YubiKey) provide the strongest protection against phishing.")
        },
        {
            'keywords': ['wifi', 'wi-fi', 'public network', 'hotspot', 'network', 'router'],
            'response': ("📶 **Wi-Fi Safety:**\n"
                         "• Avoid accessing banking or sensitive accounts on public Wi-Fi.\n"
                         "• Use a VPN when connected to public networks.\n"
                         "• Change the default password on your home router.\n"
                         "• Use WPA3 (or at least WPA2) encryption for your home Wi-Fi.\n"
                         "• Disable auto-connect to open networks on your devices.")
        },
        {
            'keywords': ['qr', 'qr code', 'scan'],
            'response': ("📱 **QR Code Safety:**\n"
                         "• Never scan QR codes from untrusted sources — they can redirect to phishing sites.\n"
                         "• Scammers paste malicious QR codes over legitimate ones in public places.\n"
                         "• Use your phone's built-in scanner which previews URLs before opening.\n"
                         "• Never enter personal info or make payments through QR-redirected pages without verifying the domain.")
        },
        {
            'keywords': ['whatsapp', 'telegram', 'messenger', 'signal', 'chat app', 'message'],
            'response': ("💬 **Messaging App Safety:**\n"
                         "• Be cautious of forwarded messages — they often contain misinformation or scam links.\n"
                         "• Don't join unknown groups or click invite links from strangers.\n"
                         "• Enable 2FA within your messaging apps (WhatsApp: Settings > Account > Two-step verification).\n"
                         "• Scammers may impersonate friends/family using stolen profile pictures.\n"
                         "• Report and block suspicious contacts immediately.")
        },
        {
            'keywords': ['identity theft', 'stolen identity', 'aadhar', 'aadhaar', 'pan card', 'kyc', 'document'],
            'response': ("🪪 **Identity Protection:**\n"
                         "• Never share Aadhaar, PAN, or other ID documents via messaging apps or email.\n"
                         "• Mask your Aadhaar number when sharing (use mAadhaar app for virtual IDs).\n"
                         "• Shred physical documents before disposing of them.\n"
                         "• Regularly check your credit reports for unauthorized accounts.\n"
                         "• Be wary of fake KYC update calls/messages from 'banks'.")
        },
        {
            'keywords': ['social media', 'instagram', 'facebook', 'twitter', 'linkedin', 'account hack', 'hacked'],
            'response': ("📲 **Social Media Security:**\n"
                         "• Use strong, unique passwords for each social media account.\n"
                         "• Enable 2FA and review login activity regularly.\n"
                         "• Be cautious of DMs from strangers, especially with links or 'investment opportunities'.\n"
                         "• Limit the personal information you share publicly (location, birthdate, workplace).\n"
                         "• If your account is hacked, use the platform's recovery process immediately and alert your contacts.")
        },
        {
            'keywords': ['money', 'invest', 'crypto', 'bitcoin', 'stock', 'trading', 'forex', 'mlm', 'ponzi', 'scheme'],
            'response': ("💰 **Investment & Financial Scam Awareness:**\n"
                         "• 'Guaranteed high returns with zero risk' is ALWAYS a scam.\n"
                         "• Research any investment platform on SEBI's website before investing.\n"
                         "• Crypto scams often promise airdrops or doubling your coins — these are fraudulent.\n"
                         "• Never invest based on tips from unknown social media contacts.\n"
                         "• Ponzi/MLM schemes rely on recruiting others — if recruitment is the main revenue source, it's a scam.")
        },
        {
            'keywords': ['report', 'complain', 'helpline', 'cyber cell', 'cyber crime', 'cybercrime', 'police'],
            'response': ("📞 **How to Report Cyber Crime (India):**\n"
                         "• National Cyber Crime Helpline: 1930\n"
                         "• Online Portal: https://cybercrime.gov.in\n"
                         "• You can also file an FIR at your nearest police station.\n"
                         "• Preserve evidence: screenshots, transaction IDs, chat logs, email headers.\n"
                         "• Report phishing URLs to Google Safe Browsing and your bank's fraud team.")
        },
    ]

    # Find the best matching topic
    best_match = None
    best_score = 0
    for entry in knowledge:
        score = sum(1 for kw in entry['keywords'] if kw in lower_query)
        if score > best_score:
            best_score = score
            best_match = entry

    if best_match and best_score > 0:
        return best_match['response']

    # --- Fallback: Check if query is very short / meaningless ---
    if len(lower_query) < 4 or not any(c.isalpha() for c in lower_query):
        return "👍 I'm here whenever you need help! Feel free to ask me about phishing, scams, password safety, UPI fraud, or any cybersecurity topic."

    # --- Intelligent Fallback ---
    return (
        f"That's an interesting question! While I don't have a specific answer for '{query}', "
        "here are some general cybersecurity best practices:\n\n"
        "🔒 Keep all your software and apps updated.\n"
        "🔑 Use Two-Factor Authentication (2FA) wherever available.\n"
        "🚫 Never share OTPs, passwords, or personal documents with strangers.\n"
        "🔗 Always verify links before clicking — hover to preview the URL.\n"
        "📞 Report suspicious activity to the Cyber Crime Helpline: 1930\n\n"
        "You can ask me specifically about passwords, phishing, UPI fraud, VPNs, malware, social engineering, and more!"
    )
