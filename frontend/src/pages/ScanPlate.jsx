import React, { useState } from 'react';
import { Camera, Cpu, UploadCloud, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ScanPlate() {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [edgeMode, setEdgeMode] = useState(true); // AMD Innovation Feature

  const handleScan = () => {
    setScanning(true);
    setResult(null);
    
    // Simulate Edge AI Inference Time
    setTimeout(() => {
      setScanning(false);
      setResult({
        food: "Masala Dosa with Sambar",
        calories: 450,
        macros: { protein: 12, carbs: 65, fats: 15 },
        verdict: "Good Choice",
        advice: "Great source of fermented carbs. To optimize, try eating the sambar (protein) before the dosa to reduce the glucose spike."
      });
    }, 2500);
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col h-full">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Scan Your Plate</h1>
          <p className="text-slate-500 mt-1">Instant nutritional breakdown using vision AI.</p>
        </div>
        
        {/* AMD Innovation Toggle */}
        <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="flex flex-col items-end">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1">
              <Cpu size={14} className="text-primary-blue" />
              AMD Ryzen™ AI Edge Mode
            </span>
            <span className="text-[10px] text-slate-500">Privacy-First Local Inference</span>
          </div>
          <button 
            onClick={() => setEdgeMode(!edgeMode)}
            className={`w-12 h-6 rounded-full relative transition-colors ${edgeMode ? 'bg-primary-blue' : 'bg-slate-300'}`}
          >
            <motion.div 
              className="w-4 h-4 bg-white rounded-full absolute top-1"
              animate={{ left: edgeMode ? '1.5rem' : '0.25rem' }}
            />
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 flex-1">
        {/* Scanner Area */}
        <div className="lg:w-1/2 flex flex-col gap-4">
          <div className="aspect-square bg-slate-100 rounded-3xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center p-8 relative overflow-hidden">
            
            {scanning && (
              <div className="absolute inset-0 z-10 bg-slate-900/10 backdrop-blur-sm flex flex-col items-center justify-center">
                <motion.div 
                  className="w-full h-1 bg-primary-green absolute top-0"
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  style={{ boxShadow: '0 0 20px #2ecc71' }}
                />
                <Cpu className="w-12 h-12 text-primary-blue mb-4 animate-pulse" />
                <span className="font-bold text-slate-800 bg-white px-4 py-2 rounded-full shadow-lg">
                  {edgeMode ? 'Processing locally on NPU...' : 'Uploading to Cloud...'}
                </span>
              </div>
            )}

            {!scanning && !result && (
              <>
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-md text-slate-400 mb-4">
                  <Camera size={32} />
                </div>
                <h3 className="font-bold text-slate-700">Point your camera at the food</h3>
                <p className="text-sm text-slate-500 text-center mt-2 max-w-[250px]">
                  Take a clear photo of your meal. We'll identify the ingredients and estimate the macros.
                </p>
                <button 
                  onClick={handleScan}
                  className="mt-6 bg-slate-900 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition"
                >
                  Simulate Scan
                </button>
              </>
            )}

            {result && !scanning && (
               <img src="https://images.unsplash.com/photo-1589301760014-d929f39ce9de?w=800&q=80" alt="Mock Food" className="absolute inset-0 w-full h-full object-cover opacity-60" />
            )}
          </div>
          
          {edgeMode && (
            <div className="bg-green-50 text-green-800 p-4 rounded-xl text-sm flex gap-3 border border-green-100">
              <ShieldCheck className="flex-shrink-0" />
              <div>
                <strong>Privacy Guaranteed.</strong> Because Edge Mode is active, this image will not leave your device. All processing is done locally via the Neural Processing Unit.
              </div>
            </div>
          )}
        </div>

        {/* Results Area */}
        <div className="lg:w-1/2">
          {result ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6 h-full border border-slate-200"
            >
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                <CheckCircle2 size={14} /> Scan Complete
              </div>
              
              <h2 className="text-2xl font-bold text-slate-900">{result.food}</h2>
              <div className="text-4xl font-black text-slate-800 mt-2 mb-6">{result.calories} <span className="text-lg text-slate-500 font-medium">kcal</span></div>

              <h3 className="font-bold text-slate-700 mb-3 border-b border-slate-100 pb-2">Macros Breakdown</h3>
              <div className="space-y-4 mb-8">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-slate-600">Protein</span>
                    <span className="font-bold text-slate-800">{result.macros.protein}g</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2"><div className="bg-blue-500 h-2 rounded-full" style={{width: '20%'}}></div></div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-slate-600">Carbs</span>
                    <span className="font-bold text-slate-800">{result.macros.carbs}g</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2"><div className="bg-orange-500 h-2 rounded-full" style={{width: '65%'}}></div></div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-slate-600">Fats</span>
                    <span className="font-bold text-slate-800">{result.macros.fats}g</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2"><div className="bg-yellow-500 h-2 rounded-full" style={{width: '30%'}}></div></div>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                <h3 className="font-bold text-primary-blue flex items-center gap-2 mb-1">
                  <AlertCircle size={16} /> AharAI Verdict: {result.verdict}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {result.advice}
                </p>
              </div>

              <button 
                onClick={() => setResult(null)}
                className="w-full mt-6 py-3 rounded-full border-2 border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition"
              >
                Scan Another Item
              </button>
            </motion.div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-3xl p-8">
              <UploadCloud size={48} className="mb-4 opacity-50" />
              <p className="text-center font-medium">Results will appear here after scanning.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
