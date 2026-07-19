import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Globe, ShieldAlert, CheckCircle, AlertTriangle, Loader2, Bot } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WebsitePhishing() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { token } = useAuth();

  const handleScan = async () => {
    if (!url) return;
    setIsLoading(true);
    setResult(null);
    try {
      const res = await axios.post(
        'http://localhost:8000/api/scan/website/',
        { url },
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
          <Globe className="mr-3 h-8 w-8 text-teal-500" />
          Website Phishing Scanner
        </h2>
        <p className="text-muted-foreground mt-2">Enter a URL to detect malicious redirections, poor reputation, or phishing domains.</p>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 shadow-sm relative overflow-hidden">
        <div className="absolute top-[-50%] right-[-10%] w-64 h-64 bg-teal-500/10 rounded-full blur-[80px]" />
        
        <div className="space-y-4 relative z-10">
          <div>
             <label className="text-sm font-medium text-foreground">Website URL</label>
             <div className="flex gap-4 mt-2">
                 <input
                   type="url"
                   value={url}
                   onChange={(e) => setUrl(e.target.value)}
                   placeholder="https://example-secure-login.xyz"
                   className="flex-1 rounded-lg border border-input bg-background/50 px-4 py-3 text-sm focus:ring-2 focus:ring-teal-500/50 outline-none transition-all"
                 />
                 <button
                    onClick={handleScan}
                    disabled={isLoading || !url}
                    className="flex shrink-0 items-center justify-center rounded-lg bg-teal-600 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-teal-500/25 hover:bg-teal-700 transition-all disabled:opacity-50"
                 >
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin text-white" /> : <ShieldAlert className="mr-2 h-4 w-4" />}
                    {isLoading ? "Scanning..." : "Scan URL"}
                 </button>
             </div>
          </div>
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
                {result.threat_category === 'Dangerous' ? 'Dangerous Domain' : (result.is_scam ? 'Suspicious URL' : 'Website Appears Safe')}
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
                    <Bot className="w-4 h-4 mr-2 text-teal-500" /> URL Scan Result
                  </h4>
                  <p className="text-sm text-muted-foreground bg-background rounded-lg p-3 border border-border leading-relaxed">
                    {result.ai_explanation}
                  </p>
                </div>
                <div>
                  <h4 className="flex items-center text-sm font-semibold text-foreground mb-2">
                    <ShieldAlert className="w-4 h-4 mr-2 text-teal-500" /> Recommendation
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
