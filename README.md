# FraudWatch: Unified Cybersecurity Platform

FraudWatch is a production-ready, AI-powered cybersecurity platform designed to detect and prevent a wide variety of modern online scams in real-time. Built for the Smart India Hackathon, it features a comprehensive suite of threat intelligence tools in a premium, glassmorphism-styled React dashboard.

## Key Features
- **SMS & Text Analysis**: Machine learning classification for identifying smishing and deceptive text.
- **WhatsApp Scam Detection**: Tailored NLP models specifically for messenger-style approaches.
- **Email Phishing Scanner**: Analyzes headers, metadata, and language cues to flag phishing emails.
- **Website/URL Validation**: Heuristic and structural checks to block malicious domains.
- **QR Code Verification**: Image processing to decode and vet hidden QR payloads.
- **Fake UPI Screenshot Detection**: OCR and visual anomaly detection to prevent payment fraud.
- **Community Intelligence Portal**: Crowdsourced threat intelligence and trending alerts.
- **Personal Cyber Safety Dashboard**: Aggregated historical scan analytics and personalized risk scores.
- **AI Cyber Assistant**: Embedded conversational agent for interactive cybersecurity education.

## Tech Stack
- **Frontend**: React, TypeScript, Vite, Tailwind CSS, Framer Motion, Recharts
- **Backend**: Python, Django REST Framework (DRF)
- **Database**: PostgreSQL (or SQLite for dev)
- **Authentication**: JWT (JSON Web Tokens)
- **Machine Learning**: Scikit-learn, Transformers, PyTorch, EasyOCR, OpenCV

## Getting Started

### 1. Backend Setup
1. Navigate to the backend directory:
   `cd backend`
2. Create and activate a virtual environment:
   `python -m venv venv`
   *(Windows)* `.\venv\Scripts\activate` or *(Mac/Linux)* `source venv/bin/activate`
3. Install dependencies:
   `pip install -r requirements.txt`
4. Apply migrations and run:
   `python manage.py makemigrations`
   `python manage.py migrate`
   `python manage.py runserver`

### 2. Frontend Setup
1. Navigate to the frontend directory:
   `cd frontend`
2. Install dependencies:
   `npm install`
3. Run the development server:
   `npm run dev`

The application will be available at `http://localhost:5173`.
