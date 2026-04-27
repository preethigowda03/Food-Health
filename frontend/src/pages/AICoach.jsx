import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Send, X, ShieldCheck } from 'lucide-react';

export default function AICoach({ onClose }) {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi Sudeep! I'm AharAI. How can I help you optimize your health today?" }
  ]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e) => {
    e?.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      let response = "That's an interesting approach. Let me analyze your recent trends.";
      
      if (input.toLowerCase().includes('biryani')) {
        response = "Biryani is delicious but high in refined carbs. Given you have mild insulin resistance (from your onboarding), maybe swap it for a Chicken Tikka Salad from the canteen? You'll hit your protein goals without the crash! 🥗";
      } else if (input.toLowerCase().includes('budget') || input.toLowerCase().includes('₹')) {
        response = "For under ₹50, grab 2 boiled eggs and a bowl of mixed sprouts from the local stall. Perfect protein and fiber combo for your muscle-building goal! 🥚💪";
      }

      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    }, 1500);
  };

  const toggleListen = () => {
    setIsListening(!isListening);
    if (!isListening) {
      setTimeout(() => {
        setIsListening(false);
        setInput("I have ₹100 and want something healthy for dinner.");
      }, 2000);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 50, scale: 0.95 }}
      className="fixed bottom-4 right-4 z-50 flex flex-col w-[380px] h-[600px] bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200"
    >
      {/* Header */}
      <header className="bg-primary-blue p-4 flex justify-between items-center text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center border border-white/40">
            🤖
          </div>
          <div>
            <h2 className="font-bold leading-tight">Coach Ahar</h2>
            <p className="text-xs text-blue-100 flex items-center gap-1">
              <ShieldCheck size={12} /> Local AI Active
            </p>
          </div>
        </div>
        <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition">
          <X size={20} />
        </button>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-slate-50">
        <AnimatePresence>
          {messages.map((msg, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`max-w-[85%] rounded-2xl p-3 text-sm shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-slate-900 text-white self-end rounded-tr-none' 
                  : 'bg-white text-slate-800 self-start rounded-tl-none border border-slate-100'
              }`}
            >
              {msg.content}
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-slate-100">
        <form onSubmit={handleSend} className="flex gap-2 items-center relative">
          <button 
            type="button"
            onClick={toggleListen}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
              isListening ? 'bg-red-100 text-red-500 animate-pulse' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
            }`}
          >
            <Mic size={18} />
          </button>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={isListening ? "Listening..." : "Ask your coach..."}
            className="flex-1 bg-slate-100 border-none rounded-full py-3 px-4 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
          />
          <button 
            type="submit"
            className="w-10 h-10 rounded-full bg-primary-blue text-white flex items-center justify-center font-bold hover:bg-blue-600 transition disabled:opacity-50"
            disabled={!input.trim()}
          >
            <Send size={16} className="ml-1" />
          </button>
        </form>
      </div>
    </motion.div>
  );
}
