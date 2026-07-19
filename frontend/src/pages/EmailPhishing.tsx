import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Mail, ShieldAlert, CheckCircle, AlertTriangle, Loader2, Bot } from 'lucide-react';
import { motion } from 'framer-motion';

export default function EmailPhishing() {
  const [subject, setSubject] = useState('');
  const [sender, setSender] = useState('');
  const [body, setBody] = useState('');
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { token } = useAuth();

  const handleScan = async () => {
    if (!body && !subject) return;
    setIsLoading(true);
    setResult(null);
    try {
      const res = await axios.post(
        'http://localhost:8000/api/scan/email/',
        { subject, sender, body },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setResult(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h2 className="text-3xl font-bold tracking-tight flex items-center">
          <Mail className="mr-3 h-8 w-8 text-blue-500" />
          Email Phishing Detection
        </h2>
        <p className="text-muted-foreground mt-2">Analyze emails for malicious brand impersonation, urgent requests, and phishing threats.</p>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 shadow-sm relative overflow-hidden">
        <div className="absolute top-[-50%] right-[-10%] w-64 h-64 bg-blue-500/10 rounded-full blur-[80px]" />
        
        <div className="space-y-4 relative z-10">
          <div>
             <label className="text-sm font-medium text-foreground">Sender Email</label>
             <input
               type="email"
               value={sender}
               onChange={(e) => setSender(e.target.value)}
               placeholder="e.g. security@paypal-support.site"
               className="mt-1 w-full rounded-lg border border-input bg-background/50 px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500/50 outline-none transition-all"
             />
          </div>
          <div>
             <label className="text-sm font-medium text-foreground">Subject Line</label>
             <input
               type="text"
               value={subject}
               onChange={(e) => setSubject(e.target.value)}
               placeholder="e.g. URGENT: Your account has been suspended"
               className="mt-1 w-full rounded-lg border border-input bg-background/50 px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500/50 outline-none transition-all"
             />
          </div>
          <div>
             <label className="text-sm font-medium text-foreground">Email Body</label>
             <textarea
               value={body}
               onChange={(e) => setBody(e.target.value)}
               placeholder="Paste the email content here..."
               className="mt-1 w-full h-32 rounded-lg border border-input bg-background/50 px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500/50 outline-none resize-none transition-all"
             />
          </div>
        </div>

        <div className="mt-6 flex justify-end relative z-10">
          <button
            onClick={handleScan}
            disabled={isLoading || (!body && !subject)}
            className="flex items-center rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-500/25 hover:bg-blue-700 transition-all disabled:opacity-50"
          >
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin text-white" /> : <ShieldAlert className="mr-2 h-4 w-4" />}
            {isLoading ? "Scanning Email..." : "Analyze Email"}
          </button>
        </div>
      </div>

      {result && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className={`rounded-xl border p-6 shadow-lg ${result.is_scam ? (result.threat_category === 'Dangerous' ? 'border-destructive/30 bg-destructive/5' : 'border-orange-500/30 bg-orange-500/5') : 'border-green-500/30 bg-green-500/5'}`}
        >
          <div className="flex items-start">
            <div className={`mt-1 p-2 rounded-full ${result.is_scam ? (result.threat_category === 'Dangerous' ? 'bg-destructive/20 text-destructive' : 'bg-orange-500/20 text-orange-500') : 'bg-green-500/20 text-green-500'}`}>
              {result.threat_category === 'Dangerous' ? <AlertTriangle className="h-6 w-6" /> : (result.threat_category === 'Suspicious' ? <AlertTriangle className="h-6 w-6" /> : <CheckCircle className="h-6 w-6" />)}
            </div>
            <div className="ml-4 flex-1">
              <h3 className={`text-xl font-semibold ${result.is_scam ? (result.threat_category === 'Dangerous' ? 'text-destructive' : 'text-orange-500') : 'text-green-500'}`}>
                {result.threat_category === 'Dangerous' ? 'High Threat Detected' : (result.is_scam ? 'Suspicious Email' : 'Message Appears Safe')}
              </h3>
              
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                <div className="bg-background rounded-lg border border-border p-4">
                  <p className="text-sm text-muted-foreground mb-1">Risk Score</p>
                  <p className="text-2xl font-bold">{result.risk_score.toFixed(2)}</p>
                </div>
                <div className="bg-background rounded-lg border border-border p-4">
                  <p className="text-sm text-muted-foreground mb-1">Confidence</p>
                  <p className="text-2xl font-bold">{result.confidence_percent}%</p>
                </div>
                <div className="bg-background rounded-lg border border-border p-4">
                  <p className="text-sm text-muted-foreground mb-1">Category</p>
                  <p className="text-lg font-bold">{result.threat_category}</p>
                </div>
              </div>
              
              <div className="mt-6 space-y-4">
                <div>
                  <h4 className="flex items-center text-sm font-semibold text-foreground mb-2">
                    <Bot className="w-4 h-4 mr-2 text-blue-500" /> AI Explanation
                  </h4>
                  <p className="text-sm text-muted-foreground bg-background rounded-lg p-3 border border-border leading-relaxed">
                    {result.ai_explanation}
                  </p>
                </div>
                <div>
                  <h4 className="flex items-center text-sm font-semibold text-foreground mb-2">
                    <ShieldAlert className="w-4 h-4 mr-2 text-blue-500" /> Recommendation
                  </h4>
                  <p className="text-sm text-muted-foreground bg-background rounded-lg p-3 border border-border leading-relaxed">
                    {result.safety_recommendation}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
