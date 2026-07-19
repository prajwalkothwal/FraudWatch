import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Shield, ShieldAlert, Activity, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { token, user } = useAuth();

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        if (!token) return;
        const res = await axios.get('http://localhost:8000/api/analytics/', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, [token]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Personal Cyber Safety Dashboard</h2>
          <p className="text-muted-foreground mt-2">Loading your threat analytics...</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="h-12 w-12 rounded-full bg-muted animate-pulse mb-4" />
              <div className="h-4 w-24 bg-muted animate-pulse mb-2 rounded" />
              <div className="h-6 w-16 bg-muted animate-pulse rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  const chartData = [
    { name: 'Safe', count: data?.safe_scans || 0, color: '#10b981' },
    { name: 'Risky / Scam', count: data?.risky_scans || 0, color: '#ef4444' }
  ];

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Personal Cyber Safety Dashboard</h2>
        <p className="text-muted-foreground mt-2">Welcome back{user ? `, ${user.username}` : ''}. Here is your recent threat timeline.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <motion.div initial={{opacity: 0, y:20}} animate={{opacity: 1, y: 0}} className="rounded-xl border border-border bg-card p-6 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Total Scans</p>
            <h3 className="text-3xl font-bold mt-1">{data?.total_scans || 0}</h3>
          </div>
          <Activity className="h-10 w-10 text-blue-500 opacity-20" />
        </motion.div>
        <motion.div initial={{opacity: 0, y:20}} animate={{opacity: 1, y: 0}} transition={{delay: 0.1}} className="rounded-xl border border-border bg-card p-6 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Safe Activity</p>
            <h3 className="text-3xl font-bold mt-1 text-emerald-500">{data?.safe_scans || 0}</h3>
          </div>
          <Shield className="h-10 w-10 text-emerald-500 opacity-20" />
        </motion.div>
        <motion.div initial={{opacity: 0, y:20}} animate={{opacity: 1, y: 0}} transition={{delay: 0.2}} className="rounded-xl border border-border bg-card p-6 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Threats Detected</p>
            <h3 className="text-3xl font-bold mt-1 text-red-500">{data?.risky_scans || 0}</h3>
          </div>
          <ShieldAlert className="h-10 w-10 text-red-500 opacity-20" />
        </motion.div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <h3 className="text-xl font-bold mb-6">Scan Safety Overview</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff'}} />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6 shadow-sm flex flex-col h-full">
          <h3 className="text-xl font-bold mb-6 flex items-center">
            <Clock className="mr-2 h-5 w-5 text-blue-500" /> Recent Scans
          </h3>
          <div className="flex-1 overflow-y-auto pr-2 space-y-4">
            {data?.recent_scans?.length > 0 ? (
              data.recent_scans.map((scan: any, i: number) => (
                <div key={i} className="flex items-center justify-between border-b border-border pb-3 last:border-0 cursor-default hover:bg-muted/50 p-2 rounded-lg transition-colors">
                  <div className="overflow-hidden pr-3">
                    <p className="font-medium flex items-center">
                      <span className={`w-2 h-2 rounded-full mr-2 flex-shrink-0 ${scan.is_safe ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                      {scan.scan_type} Check
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 truncate max-w-[200px]">{scan.details?.input || 'File Check'}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className={`text-sm font-semibold ${scan.is_safe ? 'text-emerald-500' : 'text-red-500'}`}>
                      {scan.is_safe ? 'Safe' : 'Threat'}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{new Date(scan.created_at).toLocaleDateString()}</p>
                  </div>
                </div>
              ))
            ) : (
                <div className="text-center text-muted-foreground py-10">No recent scans found. Create some scans to see them here!</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
