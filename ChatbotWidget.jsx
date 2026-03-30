import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{ text: "Hi! Ask me anything about your attendance or eligibility.", isBot: true }]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { text: input, isBot: false }]);
    const query = input.toLowerCase();
    setInput('');
    
    setTimeout(() => {
      let reply = "I'm not sure about that. Try asking about your attendance percentage!";
      if (query.includes('eligible') || query.includes('exam')) reply = "Based on the 75% threshold, if you maintain your current streak you will be perfectly eligible for exams!";
      if (query.includes('what is my attendance') || query.includes('percentage')) reply = "Your attendance is dynamically tracked on your dashboard. Keep it above 70% to avoid AI warnings.";
      if (query.includes('hello') || query.includes('hi')) reply = "Hello! How can I assist you with your college attendance today?";
      setMessages(prev => [...prev, { text: reply, isBot: true }]);
    }, 1000);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white shadow-[0_8px_32px_rgba(37,99,235,0.4)] hover:scale-110 transition-transform z-50"
      >
        <MessageCircle size={24} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-8 w-80 glass rounded-3xl overflow-hidden shadow-2xl z-50 flex flex-col border border-white/40 dark:border-slate-700 shadow-[0_16px_40px_rgba(0,0,0,0.2)]"
          >
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 flex justify-between items-center text-white">
              <h3 className="font-bold flex items-center gap-2"><MessageCircle size={18} /> NexusAI Assist</h3>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-lg transition-colors"><X size={18} /></button>
            </div>
            
            <div className="h-80 overflow-y-auto p-4 space-y-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.isBot ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-[80%] px-4 py-2 text-sm shadow-sm ${m.isBot ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-2xl rounded-tl-sm' : 'bg-blue-600 text-white rounded-2xl rounded-tr-sm'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex gap-2 rounded-b-3xl">
              <input 
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder="Type your question..."
                className="flex-1 bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-200"
              />
              <button onClick={handleSend} className="bg-blue-600 text-white w-10 h-10 rounded-xl flex items-center justify-center hover:bg-blue-700 transition-colors shadow-md">
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
