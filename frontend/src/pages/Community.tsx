import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Users, AlertTriangle, ShieldCheck, Clock, Flag, Search, PlusCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Community() {
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();
  
  const [showModal, setShowModal] = useState(false);
  const [newReport, setNewReport] = useState({ report_type: 'URL', content: '', description: '' });

  const fetchReports = async () => {
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:8000/api/community/');
      setReports(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8000/api/community/', newReport, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      setShowModal(false);
      setNewReport({ report_type: 'URL', content: '', description: '' });
      fetchReports();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight flex items-center">
            <Users className="mr-3 h-8 w-8 text-blue-500" />
            Community Scam Intelligence
          </h2>
          <p className="text-muted-foreground mt-2">Crowdsourced real-time threat intelligence from users worldwide.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <PlusCircle className="mr-2 h-4 w-4" />
          Report a Scam
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reports.map((report, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}
              key={report.id} 
              className="bg-card border border-border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-bl-full -z-10 group-hover:bg-blue-500/10 transition-colors" />
              <div className="flex justify-between items-start mb-4">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-500/10 text-red-500 border border-red-500/20">
                  {report.report_type} Scam
                </span>
                <div className="flex items-center text-xs text-muted-foreground">
                  <Clock className="mr-1 h-3 w-3" />
                  {new Date(report.created_at).toLocaleDateString()}
                </div>
              </div>
              <h3 className="font-semibold text-lg mb-2 text-foreground break-words">{report.content}</h3>
              <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{report.description}</p>
              
              <div className="pt-4 border-t border-border flex justify-between items-center text-xs">
                 <span className="text-muted-foreground flex items-center">
                    <ShieldCheck className="inline mr-1 h-4 w-4 text-emerald-500" /> 
                    {report.is_verified ? 'Verified Threat' : 'Pending Verification'}
                 </span>
                 <button className="text-blue-500 hover:text-blue-400 font-medium inline-flex items-center">
                     Details <ArrowRight className="ml-1 h-3 w-3" />
                 </button>
              </div>
            </motion.div>
          ))}
          {reports.length === 0 && (
             <div className="col-span-full py-20 text-center text-muted-foreground bg-card border border-border rounded-xl border-dashed">
                <Flag className="h-10 w-10 mx-auto mb-3 opacity-50" />
                <p>No community reports found. Be the first to report a threat.</p>
             </div>
          )}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
          <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-card border border-border rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="p-6 border-b border-border">
              <h3 className="text-xl font-bold flex items-center"><AlertTriangle className="mr-2 text-red-500" /> Report Threat</h3>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Scam Type</label>
                <select 
                  value={newReport.report_type} onChange={e => setNewReport({...newReport, report_type: e.target.value})}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="PHONE">Phone Number</option>
                  <option value="URL">Website URL</option>
                  <option value="UPI">UPI ID</option>
                  <option value="EMAIL">Email Address</option>
                  <option value="TEXT">Text Message</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Target (Number, URL, etc)</label>
                <input 
                  required type="text" placeholder="e.g. +91 9876543210"
                  value={newReport.content} onChange={e => setNewReport({...newReport, content: e.target.value})}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea 
                  required rows={4} placeholder="How did they approach you? What did they ask for?"
                  value={newReport.description} onChange={e => setNewReport({...newReport, description: e.target.value})}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                />
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 rounded-lg text-sm font-medium border border-border hover:bg-secondary transition">Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg text-sm font-medium bg-red-600 text-white hover:bg-red-700 transition">Submit Report</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
