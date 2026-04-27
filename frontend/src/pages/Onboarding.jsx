import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-lg glass-card p-8 shadow-xl">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-slate-800">Personalize Your AI</h2>
          <div className="text-sm font-medium text-primary-green">Step {step} of 3</div>
        </div>

        <div className="mb-8 h-2 bg-slate-100 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-primary-green"
            initial={{ width: '33%' }}
            animate={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-6"
            >
              <h3 className="text-xl font-bold text-slate-700">Basic Info</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Age</label>
                  <input type="number" placeholder="22" className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-primary-green" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">Weight (kg)</label>
                  <input type="number" placeholder="70" className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-primary-green" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Height (cm)</label>
                <input type="number" placeholder="175" className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-primary-green" />
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-6"
            >
              <h3 className="text-xl font-bold text-slate-700">Diet & Allergies</h3>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-2">Dietary Preference</label>
                <div className="grid grid-cols-2 gap-3">
                  {['Vegetarian', 'Vegan', 'Eggetarian', 'Non-Veg'].map(d => (
                    <button key={d} className="p-3 border border-slate-200 rounded-xl hover:border-primary-green hover:bg-green-50 transition font-medium text-slate-700">
                      {d}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">Any Allergies?</label>
                <input type="text" placeholder="e.g. Peanuts, Dairy" className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-primary-green" />
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-6"
            >
              <h3 className="text-xl font-bold text-slate-700">Your Goals</h3>
              <div className="flex flex-col gap-3">
                {[
                  { title: "Lose Weight", desc: "Burn fat and get leaner" },
                  { title: "Build Muscle", desc: "Increase strength and mass" },
                  { title: "More Energy", desc: "Optimize for productivity and focus" }
                ].map(g => (
                  <button key={g.title} className="p-4 border border-slate-200 rounded-xl hover:border-primary-blue hover:bg-blue-50 transition flex flex-col items-start">
                    <span className="font-bold text-slate-800">{g.title}</span>
                    <span className="text-sm text-slate-500">{g.desc}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 flex justify-between">
          <button 
            onClick={() => step > 1 && setStep(step - 1)}
            className={`px-6 py-3 rounded-full font-bold ${step === 1 ? 'opacity-0' : 'text-slate-500 hover:bg-slate-100'}`}
          >
            Back
          </button>
          <button 
            onClick={handleNext}
            className="bg-slate-900 text-white px-8 py-3 rounded-full font-bold hover:bg-slate-800 transition shadow-lg"
          >
            {step === 3 ? "Complete Setup" : "Continue"}
          </button>
        </div>
      </div>
    </div>
  );
}
