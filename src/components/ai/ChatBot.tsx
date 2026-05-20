import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Sparkles, Loader2, Bot } from 'lucide-react';
import { Button } from '../ui/Button';
import ReactMarkdown from 'react-markdown';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

export function ChatBot() {
  const { user, profile, signIn, getToken } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string; isError?: boolean }[]>([
    { role: 'bot', text: "Hello! I'm WanderBot. Planning an escape? Ask me anything about travel destinations or hidden gems!" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    if (!user) {
      signIn();
      return;
    }

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const token = await getToken();
      const response = await fetch('/api/ai/chatbot', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await response.json();
      
      if (response.status === 403) {
        setMessages(prev => [...prev, { 
          role: 'bot', 
          text: data.error || "Premium plan required.",
          isError: true
        }]);
      } else {
        setMessages(prev => [...prev, { role: 'bot', text: data.reply }]);
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'bot', text: "Sorry, I'm having trouble connecting to my creative brain right now." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="absolute bottom-24 right-0 w-[420px] max-w-[calc(100vw-2rem)] h-[650px] bg-white rounded-[3rem] shadow-2xl shadow-brand-muted/20 border border-brand-border flex flex-col overflow-hidden"
            >
              {/* Header */}
              <div className="p-8 bg-brand-heading text-white flex items-center justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-green/20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
                <div className="flex items-center space-x-4 relative z-10">
                  <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20">
                    <Bot className="w-6 h-6 text-brand-green" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-lg">WanderBot</h4>
                    <div className="flex items-center text-[10px] space-x-2 uppercase tracking-widest font-bold text-brand-green">
                      <div className="w-1.5 h-1.5 bg-brand-green rounded-full animate-pulse" />
                      <span>Ready to Assist</span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors relative z-10"
                >
                  <X className="w-5 h-5 text-white/50 hover:text-white" />
                </button>
              </div>

              {/* Messages */}
              <div 
                ref={scrollRef}
                className="flex-grow p-8 overflow-y-auto space-y-8 scrollbar-hide bg-brand-bg relative"
              >
                <div className="absolute inset-0 natural-dots opacity-5 pointer-events-none" />
                {messages.map((m, idx) => (
                  <div 
                    key={idx} 
                    className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} relative z-10`}
                  >
                    <div className={`max-w-[85%] p-6 rounded-[2rem] text-sm leading-relaxed shadow-sm ${
                      m.role === 'user' 
                        ? 'bg-brand-green text-white rounded-br-none border border-brand-green' 
                        : 'bg-white text-brand-text rounded-bl-none border border-brand-border'
                    }`}>
                      {m.role === 'bot' ? (
                        <div className="markdown-body text-current">
                          <ReactMarkdown>{m.text}</ReactMarkdown>
                          {m.isError && (
                            <div className="mt-4">
                               <Link to="/pricing">
                                 <Button size="sm" className="w-full rounded-xl text-[10px] font-bold uppercase tracking-widest">
                                    Upgrade to Pro
                                 </Button>
                               </Link>
                            </div>
                          )}
                        </div>
                      ) : m.text}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start relative z-10">
                     <div className="bg-white p-6 rounded-[2rem] rounded-bl-none shadow-sm border border-brand-border">
                        <div className="flex space-x-2">
                           <div className="w-2 h-2 bg-brand-green/40 rounded-full animate-bounce" />
                           <div className="w-2 h-2 bg-brand-green/40 rounded-full animate-bounce delay-100" />
                           <div className="w-2 h-2 bg-brand-green/40 rounded-full animate-bounce delay-200" />
                        </div>
                     </div>
                  </div>
                )}
              </div>

              {/* Suggestions */}
              <div className="px-8 py-3 flex gap-2 overflow-x-auto scrollbar-hide bg-white border-t border-brand-border">
                {['Best beaches?', 'Hidden gems?', 'Budget tips?'].map((q) => (
                  <button
                    key={q}
                    onClick={() => {
                      setInput(q);
                      // Auto send? Maybe just fill input for better ux
                    }}
                    className="whitespace-nowrap px-4 py-1.5 rounded-full bg-brand-tan text-brand-green text-[10px] font-bold uppercase tracking-widest border border-brand-muted/30 hover:bg-brand-green hover:text-white transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* Input */}
              <form onSubmit={handleSend} className="p-6 bg-white">
                 <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Ask me anything..."
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      className="w-full pl-8 pr-16 py-5 bg-brand-tan border border-brand-muted/30 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-transparent transition-all text-sm font-sans"
                    />
                    <button 
                      type="submit"
                      disabled={!input.trim() || loading}
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-brand-heading text-white rounded-full flex items-center justify-center hover:bg-black disabled:opacity-50 transition-all shadow-lg"
                    >
                       <Send className="w-5 h-5" />
                    </button>
                 </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(!isOpen)}
          className="w-16 h-16 bg-brand-heading text-white rounded-full shadow-2xl flex items-center justify-center relative overflow-hidden group border border-white/10"
        >
          <div className="absolute inset-0 bg-brand-green opacity-0 group-hover:opacity-20 transition-opacity" />
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                <X className="w-8 h-8" />
              </motion.div>
            ) : (
              <motion.div key="msg" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} className="relative">
                <MessageCircle className="w-8 h-8" />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-brand-green rounded-full border-2 border-brand-heading" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
    </div>
  );
}
