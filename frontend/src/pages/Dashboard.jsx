import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Flame, Droplets, Target, Activity, Zap, Plus, ArrowRight } from 'lucide-react';
import AICoach from './AICoach';
import { AnimatePresence } from 'framer-motion';

const data = [
  { name: 'Mon', calories: 2100, goal: 2400 },
  { name: 'Tue', calories: 2350, goal: 2400 },
  { name: 'Wed', calories: 2600, goal: 2400 },
  { name: 'Thu', calories: 1900, goal: 2400 },
  { name: 'Fri', calories: 2400, goal: 2400 },
  { name: 'Sat', calories: 2200, goal: 2400 },
  { name: 'Sun', calories: 2100, goal: 2400 },
];

export default function Dashboard() {
  const [showCoach, setShowCoach] = useState(false);

  return (
    <div className="max-w-6xl mx-auto space-y-6 relative">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Your Health Hub</h1>
          <p className="text-slate-500 mt-1">Here is your daily wellness breakdown.</p>
        </div>
        <button 
          onClick={() => setShowCoach(true)}
          className="hidden md:flex bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold items-center gap-2 hover:bg-slate-800 transition shadow-lg"
        >
          <MessageCircle size={18} /> Ask Coach
        </button>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { title: "Swaasthya Score", value: "850", icon: <Target className="text-primary-blue" />, bg: "bg-blue-50" },
          { title: "Calories Eaten", value: "1,240", sub: "/ 2,400 kcal", icon: <Flame className="text-orange-500" />, bg: "bg-orange-50" },
          { title: "Water Intake", value: "3", sub: "/ 8 glasses", icon: <Droplets className="text-cyan-500" />, bg: "bg-cyan-50" },
          { title: "Active Burn", value: "450", sub: "kcal", icon: <Activity className="text-primary-green" />, bg: "bg-green-50" },
        ].map((metric, i) => (
          <div key={i} className="glass-card p-5 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-xl ${metric.bg}`}>{metric.icon}</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-800">{metric.value} <span className="text-sm text-slate-500 font-medium">{metric.sub}</span></div>
              <div className="text-sm font-medium text-slate-500 mt-1">{metric.title}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts and Insights Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 glass-card p-6 border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-slate-800">Calorie Intake Trend</h2>
            <select className="bg-slate-50 border border-slate-200 text-sm rounded-lg px-3 py-1 font-medium text-slate-600 outline-none">
              <option>This Week</option>
              <option>Last Week</option>
            </select>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorCal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3498db" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3498db" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8'}} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Area type="monotone" dataKey="calories" stroke="#3498db" strokeWidth={3} fillOpacity={1} fill="url(#colorCal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Predictive Risk Alerts */}
        <div className="glass-card p-6 bg-gradient-to-b from-white to-orange-50/30 border border-orange-100 shadow-sm flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="text-orange-500 w-5 h-5" />
            <h2 className="text-lg font-bold text-slate-800">Predictive Alerts</h2>
          </div>
          <div className="space-y-4 flex-1">
            <div className="p-4 bg-white rounded-xl shadow-sm border border-orange-100 border-l-4 border-l-orange-500">
              <h3 className="font-bold text-slate-800 text-sm">Energy Dip Expected</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Based on your heavy carb intake at lunch (Biryani), expect a slump at 3 PM. <strong>Action:</strong> Have a black coffee or quick walk.
              </p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow-sm border border-blue-100 border-l-4 border-l-primary-blue">
              <h3 className="font-bold text-slate-800 text-sm">Hydration Warning</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                You've only had 3 glasses of water today. Drink 2 more glasses in the next hour to hit your minimum target.
              </p>
            </div>
          </div>
          <button className="w-full mt-4 py-3 rounded-xl bg-orange-100 text-orange-700 font-bold text-sm hover:bg-orange-200 transition">
            View All Insights
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showCoach && <AICoach onClose={() => setShowCoach(false)} />}
      </AnimatePresence>
      
      {/* Mobile FAB */}
      <button 
        onClick={() => setShowCoach(true)}
        className="md:hidden fixed bottom-20 right-6 w-14 h-14 bg-slate-900 text-white rounded-full flex items-center justify-center shadow-2xl z-40"
      >
        <MessageCircle size={24} />
      </button>
    </div>
  );
}
