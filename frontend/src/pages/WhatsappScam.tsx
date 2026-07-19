import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { MessageSquare, ShieldAlert, CheckCircle, AlertTriangle, Loader2, Bot } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WhatsappScam() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { token } = useAuth();

  const handleScan = async () => {
    if (!text) return;
    setIsLoading(true);
    setResult(null);
    try {
      const res = await axios.post(
        'http://localhost:8000/api/scan/whatsapp/',
        { text },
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
          <MessageSquare className="mr-3 h-8 w-8 text-green-500" />
          WhatsApp Scam Detection
        </h2>
        <p className="text-muted-foreground mt-2">Paste suspicious forwarded WhatsApp messages below to detect deep fakes and scams.</p>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 shadow-sm relative overflow-hidden">
        {/* Glow effect with WhatsApp color styling */}
        <div className="absolute top-[-50%] right-[-10%] w-64 h-64 bg-green-500/10 rounded-full blur-[80px]" />
        
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="e.g. Earn 5000 rs daily by liking youtube videos. Click this link to start..."
          className="w-full h-32 rounded-lg border border-input bg-background/50 backdrop-blur-sm px-4 py-3 text-sm focus:ring-2 focus:ring-green-500/50 outline-none resize-none transition-all relative z-10"
        />
        <div className="mt-4 flex justify-end relative z-10">
          <button
            onClick={handleScan}
            disabled={isLoading || !text}
            className="flex items-center rounded-lg bg-green-600 px-6 py-2.5 text-sm font-medium text-white shadow-lg shadow-green-500/25 hover:bg-green-700 transition-all disabled:opacity-50"
          >
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin text-white" /> : <ShieldAlert className="mr-2 h-4 w-4" />}
            {isLoading ? "Analyzing..." : "Verify Message"}
          </button>
        </div>
      </div>

      {result && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className={`rounded-xl border p-6 shadow-lg ${result.is_scam ? 'border-destructive/30 bg-destructive/5' : 'border-green-500/30 bg-green-500/5'}`}
        >
          <div className="flex items-start">
            <div className={`mt-1 p-2 rounded-full ${result.is_scam ? 'bg-destructive/20 text-destructive' : 'bg-green-500/20 text-green-500'}`}>
              {result.is_scam ? <AlertTriangle className="h-6 w-6" /> : <CheckCircle className="h-6 w-6" />}
            </div>
            <div className="ml-4 flex-1">
              <h3 className={`text-xl font-semibold ${result.is_scam ? 'text-destructive' : 'text-green-500'}`}>
                {result.is_scam ? 'Threat Detected' : 'Message Appears Safe'}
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
                    <Bot className="w-4 h-4 mr-2 text-primary" /> AI Explanation
                  </h4>
                  <p className="text-sm text-muted-foreground bg-background rounded-lg p-3 border border-border leading-relaxed">
                    {result.ai_explanation}
                  </p>
                </div>
                <div>
                  <h4 className="flex items-center text-sm font-semibold text-foreground mb-2">
                    <ShieldAlert className="w-4 h-4 mr-2 text-primary" /> Recommendation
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
