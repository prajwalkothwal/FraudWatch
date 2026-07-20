import { Link, useLocation } from 'react-router-dom';
import { 
  ShieldAlert, 
  MessageSquare, 
  Mail, 
  Globe, 
  ScanLine, 
  Image as ImageIcon,
  Bot,
  Users,
  LayoutDashboard
} from 'lucide-react';
import { cn } from '../../lib/utils';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'SMS Scam', href: '/sms', icon: MessageSquare },
  { name: 'WhatsApp Scam', href: '/whatsapp', icon: MessageSquare },
  { name: 'Email Phishing', href: '/email', icon: Mail },
  { name: 'Website Phish', href: '/website', icon: Globe },
  { name: 'QR Code', href: '/qr', icon: ScanLine },
  { name: 'UPI Screenshot', href: '/upi', icon: ImageIcon },
  { name: 'AI Assistant', href: '/assistant', icon: Bot },
  { name: 'Community', href: '/community', icon: Users },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <div className="flex h-full w-64 flex-col border-r border-white/5 bg-black/20 backdrop-blur-2xl shadow-[4px_0_24px_rgba(0,0,0,0.2)]">
      <div className="flex h-16 shrink-0 items-center px-6">
        <ShieldAlert className="h-8 w-8 text-primary" />
        <span className="ml-3 font-semibold text-xl tracking-tight text-foreground">FraudWatch</span>
      </div>
      <div className="flex flex-1 flex-col overflow-y-auto px-4 py-4 space-y-1">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                "group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200",
                isActive 
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className={cn("mr-3 h-5 w-5 shrink-0", isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground")} />
              {item.name}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
