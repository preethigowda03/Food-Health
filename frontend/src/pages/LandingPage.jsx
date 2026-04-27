import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Activity, Apple, Brain, ChevronRight } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen premium-gradient text-slate-800 flex flex-col font-sans">
      <nav className="flex justify-between items-center p-6 lg:px-12">
        <div className="flex items-center gap-2 font-bold text-2xl tracking-tight text-slate-900">
          <Apple className="text-primary-green w-8 h-8" />
          Ahar<span className="text-primary-green">AI</span>
        </div>
        <div className="hidden md:flex gap-6 font-medium text-sm text-slate-600">
          <a href="#features" className="hover:text-primary-green transition">Features</a>
          <a href="#how-it-works" className="hover:text-primary-green transition">How it Works</a>
        </div>
        <button 
          onClick={() => navigate('/onboarding')}
          className="bg-primary-green text-white px-5 py-2.5 rounded-full font-semibold shadow-lg hover:shadow-xl hover:bg-green-600 transition-all"
        >
          Get Started
        </button>
      </nav>

      <main className="flex-1 flex flex-col lg:flex-row items-center justify-center px-6 lg:px-24 py-12 gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/2 flex flex-col items-start gap-6"
        >
          <div className="inline-flex items-center gap-2 bg-blue-100 text-primary-blue px-3 py-1 rounded-full text-sm font-semibold">
            <Activity className="w-4 h-4" /> <span>Next-Gen Health Intelligence</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight">
            Stop Tracking. <br/> Start <span className="text-gradient">Living.</span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
            AharAI is your active decision engine. It doesn't just log what you eat—it tells you what you *should* eat, right now, based on your body, budget, and habits.
          </p>
          <div className="flex gap-4 mt-4">
            <button 
              onClick={() => navigate('/onboarding')}
              className="bg-slate-900 text-white px-8 py-4 rounded-full font-bold shadow-2xl hover:scale-105 transition-transform flex items-center gap-2"
            >
              Start Free Journey <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:w-1/2 relative"
        >
          {/* Mockup Illustration */}
          <div className="relative w-full max-w-md mx-auto aspect-[4/5] bg-white rounded-3xl shadow-2xl overflow-hidden border-8 border-slate-100">
            <div className="absolute top-0 left-0 w-full h-full premium-gradient opacity-20"></div>
            <div className="p-8 flex flex-col gap-6 relative z-10 h-full">
              <header className="flex justify-between items-center">
                <div className="font-bold text-lg">Good Morning, Sudeep</div>
                <div className="w-10 h-10 rounded-full bg-slate-200"></div>
              </header>
              <div className="flex-1 flex flex-col items-center justify-center">
                <div className="w-48 h-48 rounded-full border-[12px] border-primary-green flex flex-col items-center justify-center shadow-lg relative">
                  <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Health Score</span>
                  <span className="text-5xl font-black text-slate-800">920</span>
                </div>
              </div>
              <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100 flex gap-4 items-start">
                <Brain className="w-6 h-6 text-primary-blue flex-shrink-0" />
                <p className="text-sm font-medium text-slate-700">
                  <span className="text-primary-blue font-bold">AI Insight:</span> Swapping your usual afternoon chai for green tea today will boost your recovery score by 15%.
                </p>
              </div>
            </div>
          </div>
          {/* Floating UI elements */}
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-12 top-1/4 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-xl">🥗</div>
            <div>
              <div className="text-sm font-bold text-slate-800">Scan Your Plate</div>
              <div className="text-xs text-slate-500">Instant AI Macros</div>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
