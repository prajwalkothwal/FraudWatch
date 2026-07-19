import { useState, useRef } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Banknote, ShieldAlert, CheckCircle, AlertTriangle, Loader2, Bot, Upload } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FakeUpi() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>('');
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { token } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResult(null);
    }
  };

  const handleScan = async () => {
    if (!file) return;
    setIsLoading(true);
    setResult(null);
    const formData = new FormData();
    formData.append('image', file);
    try {
      const res = await axios.post(
        'http://localhost:8000/api/scan/upi/',
        formData,
        { headers: { 
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
        } }
      );
      setResult(res.data);
    } catch (err: any) {
      console.error(err);
      if (err.response?.data?.error) {
        setResult({ is_error: true, error: err.response.data.error });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h2 className="text-3xl font-bold tracking-tight flex items-center">
          <Banknote className="mr-3 h-8 w-8 text-indigo-500" />
          Fake UPI Payment Scanner
        </h2>
        <p className="text-muted-foreground mt-2">Upload a screenshot of a UPI payment confirmation to detect spoofing apps and anomalies.</p>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 shadow-sm relative overflow-hidden">
        <div className="absolute top-[-50%] right-[-10%] w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px]" />
        
        <div className="space-y-4 relative z-10 flex flex-col items-center">
           {!preview ? (
               <div 
                   onClick={() => fileInputRef.current?.click()}
                   className="w-full max-w-md h-64 border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all bg-background/50"
               >
                   <Upload className="h-10 w-10 text-muted-foreground mb-4" />
                   <p className="font-medium text-foreground">Click to upload Screenshot</p>
                   <p className="text-xs text-muted-foreground mt-1">PNG, JPG, JPEG</p>
               </div>
           ) : (
               <div className="w-full max-w-md flex flex-col items-center space-y-4">
                   <img src={preview} alt="UPI Preview" className="h-64 object-contain rounded-lg border border-border" />
                   <button onClick={() => { setFile(null); setPreview(''); setResult(null); }} className="text-sm text-muted-foreground hover:text-foreground">
                       Remove Image
                   </button>
               </div>
           )}
           <input 
               type="file" 
               accept="image/*" 
               className="hidden" 
               ref={fileInputRef} 
               onChange={handleFileChange} 
           />
           <button
             onClick={handleScan}
             disabled={isLoading || !file}
             className="mt-6 flex items-center rounded-lg bg-indigo-600 px-8 py-3 text-sm font-medium text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-700 transition-all disabled:opacity-50"
           >
             {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin text-white" /> : <ShieldAlert className="mr-2 h-4 w-4" />}
             {isLoading ? "Running OCR Analysis..." : "Verify Payment"}
           </button>
        </div>
      </div>

      {result && result.is_error && (
          <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 shadow-lg text-center">
             <AlertTriangle className="h-10 w-10 text-destructive mx-auto mb-3" />
             <h3 className="text-xl font-semibold text-destructive">{result.error}</h3>
          </div>
      )}

      {result && !result.is_error && (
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
                {result.threat_category === 'Dangerous' ? 'Fake App Generated Image' : (result.is_scam ? 'Anomalies Detected' : 'Payment Appears Legitimate')}
              </h3>

              <div className="mt-4 grid gap-4 md:grid-cols-3">
                <div className="bg-background rounded-lg border border-border p-4">
                  <p className="text-sm text-muted-foreground mb-1">Risk Score</p>
                  <p className="text-2xl font-bold">{result.risk_score?.toFixed(2)}</p>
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
              
              {result.highlight_text?.length > 0 && (
                  <div className="mt-4 bg-background rounded-lg border p-4">
                      <p className="text-sm font-semibold mb-2">Detected Anomalies</p>
                      <ul className="list-disc pl-5 text-sm text-muted-foreground">
                          {result.highlight_text.map((t: string, i: number) => (
                              <li key={i}>{t}</li>
                          ))}
                      </ul>
                  </div>
              )}

              <div className="mt-6 space-y-4">
                <div>
                  <h4 className="flex items-center text-sm font-semibold text-foreground mb-2">
                    <Bot className="w-4 h-4 mr-2 text-indigo-500" /> Assessment
                  </h4>
                  <p className="text-sm text-muted-foreground bg-background rounded-lg p-3 border border-border leading-relaxed">
                    {result.ai_explanation}
                  </p>
                </div>
                <div>
                  <h4 className="flex items-center text-sm font-semibold text-foreground mb-2">
                    <ShieldAlert className="w-4 h-4 mr-2 text-indigo-500" /> Recommendation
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
