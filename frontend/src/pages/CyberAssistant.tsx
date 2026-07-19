import { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Bot, Send, User, ShieldAlert, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CyberAssistant() {
  const [messages, setMessages] = useState<{role: 'user'|'bot', text: string}[]>([
      { role: 'bot', text: 'Hello! I am FraudWatch AI, your personal cybersecurity assistant. How can I help you stay safe today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { token } = useAuth();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
     bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userText = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsLoading(true);

    try {
      const res = await axios.post(
        'http://localhost:8000/api/scan/chat/',
        { query: userText },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessages(prev => [...prev, { role: 'bot', text: res.data.reply }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'bot', text: 'Sorry, I am having trouble connecting to the security servers right now.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[80vh] flex flex-col">
      <div>
        <h2 className="text-3xl font-bold tracking-tight flex items-center">
          <Bot className="mr-3 h-8 w-8 text-primary" />
          AI Cyber Assistant
        </h2>
        <p className="text-muted-foreground mt-2 mb-6">Ask questions about cybersecurity, recent scams, or get advice on suspicious activities.</p>
      </div>

      <div className="flex-1 bg-card border border-border rounded-xl shadow-sm overflow-hidden flex flex-col relative">
        <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6 relative z-10 w-full scrollbar-thin scrollbar-thumb-border">
            {messages.map((msg, idx) => (
                <motion.div 
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    key={idx} 
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                    <div className={`flex items-start max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                        <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-primary/20 ml-3' : 'bg-secondary border border-border mr-3'}`}>
                             {msg.role === 'user' ? <User className="h-5 w-5 text-primary" /> : <Bot className="h-5 w-5 text-foreground" />}
                        </div>
                        <div className={`px-5 py-3 rounded-2xl ${msg.role === 'user' ? 'bg-primary text-primary-foreground rounded-tr-sm' : 'bg-secondary border border-border text-foreground rounded-tl-sm'}`}>
                            <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                        </div>
                    </div>
                </motion.div>
            ))}
            {isLoading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                    <div className="flex items-center space-x-2 bg-secondary border border-border px-4 py-3 rounded-2xl rounded-tl-sm">
                        <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Thinking...</span>
                    </div>
                </motion.div>
            )}
            <div ref={bottomRef} />
        </div>

        <div className="p-4 bg-background/50 backdrop-blur-sm border-t border-border relative z-10">
           <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex items-center relative"
           >
               <input 
                   type="text" 
                   value={input}
                   onChange={e => setInput(e.target.value)}
                   placeholder="Ask me anything about online safety..."
                   className="flex-1 rounded-full border border-input bg-background pl-5 pr-14 py-3 sm:py-4 text-sm focus:ring-2 focus:ring-primary/50 outline-none transition-all shadow-sm"
               />
               <button 
                   type="submit" 
                   disabled={!input.trim() || isLoading}
                   className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed"
               >
                   <Send className="h-4 w-4 sm:h-5 sm:w-5" />
               </button>
           </form>
        </div>
      </div>
    </div>
  );
}
