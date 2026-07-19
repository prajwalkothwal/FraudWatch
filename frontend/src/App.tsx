import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DashboardLayout } from './components/Layout/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import SmsScam from './pages/SmsScam';
import WhatsappScam from './pages/WhatsappScam';
import EmailPhishing from './pages/EmailPhishing';
import WebsitePhishing from './pages/WebsitePhishing';
import QrScan from './pages/QrScan';
import FakeUpi from './pages/FakeUpi';
import CyberAssistant from './pages/CyberAssistant';
import Community from './pages/Community';
import { Loader2 } from 'lucide-react';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { token, isLoading } = useAuth();
  
  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }
  
  if (!token) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="sms" element={<SmsScam />} />
        <Route path="whatsapp" element={<WhatsappScam />} />
        <Route path="email" element={<EmailPhishing />} />
        <Route path="website" element={<WebsitePhishing />} />
        <Route path="qr" element={<QrScan />} />
        <Route path="upi" element={<FakeUpi />} />
        <Route path="assistant" element={<CyberAssistant />} />
        <Route path="community" element={<Community />} />
        {/* Module routes go here */}
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}
