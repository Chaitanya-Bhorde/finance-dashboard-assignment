 import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({ label, val, trend, color }) => (
  <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100">
    <p className="text-slate-400 text-xs font-black uppercase tracking-widest">{label}</p>
    <div className="flex items-end justify-between mt-2">
      <h2 className="text-3xl font-black text-slate-800">{val}</h2>
      <span className={`text-${color}-500 text-xs font-bold flex items-center gap-1 bg-${color}-50 px-2 py-1 rounded-lg`}>
        {trend.startsWith('+') ? <TrendingUp size={14}/> : <TrendingDown size={14}/>} {trend}
      </span>
    </div>
  </div>
);

export default StatCard;