 import React, { useState, useEffect } from 'react';
import { useDashboard } from './context/DashboardContext';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { 
  Shield, Eye, Search, Wallet, TrendingUp, ArrowUpRight, 
  LayoutDashboard, History, Lightbulb, Sparkles, Zap, Globe, 
  Lock, Trash2, Calendar, CreditCard
} from 'lucide-react';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

const App = () => {
  const context = useDashboard();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!context || !context.stats) {
    return <div className="h-screen w-full flex items-center justify-center bg-[#020617] text-white">Initializing...</div>;
  }

  const { role, setRole, filteredTransactions, setSearchTerm, stats, insights } = context;

  const pieData = [
    { name: 'Rent', value: 1200 }, { name: 'Food', value: 200 }, 
    { name: 'Entertainment', value: 150 }, { name: 'Transport', value: 80 }
  ];

  const chartData = [
    { name: 'Mon', bal: 3000 }, { name: 'Tue', bal: 2800 }, { name: 'Wed', bal: 4500 }, 
    { name: 'Thu', bal: 4100 }, { name: 'Fri', bal: 5800 }, { name: 'Sat', bal: 6500 }
  ];

  return (
    <div className="flex min-h-screen w-full bg-[#f8fafc]">
      <aside className="w-20 lg:w-64 bg-[#020617] text-white flex flex-col sticky top-0 h-screen border-r border-white/5 z-50 transition-all duration-300">
        <div className="p-4 lg:p-8 flex flex-col items-center lg:items-start">
          <div className="flex items-center gap-3 mb-10 group cursor-pointer">
            <div className="bg-gradient-to-br from-blue-600 to-cyan-400 p-2 rounded-lg shadow-lg shadow-blue-500/20">
              <Wallet size={20} />
            </div>
            <span className="text-lg font-black tracking-tighter hidden lg:block bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">VaultFlow</span>
          </div>
          <nav className="space-y-4 w-full">
            <div className="bg-blue-600/10 text-blue-400 p-3 rounded-xl flex items-center justify-center lg:justify-start gap-3 border border-blue-500/20 cursor-pointer">
              <LayoutDashboard size={20} />
              <span className="font-bold text-[10px] uppercase tracking-widest hidden lg:block">Dashboard</span>
            </div>
            <div className="p-3 rounded-xl flex items-center justify-center lg:justify-start gap-3 text-slate-500 hover:text-slate-200 transition-all cursor-pointer">
              <History size={20} />
              <span className="font-bold text-[10px] uppercase tracking-widest hidden lg:block">History</span>
            </div>
          </nav>
        </div>
        <div className="mt-auto p-2 lg:p-6 mb-4">
          <div className={`p-2 lg:p-5 rounded-2xl border backdrop-blur-md transition-all duration-500 ${role === 'admin' ? 'bg-blue-500/5 border-blue-500/20' : 'bg-amber-500/5 border-amber-500/20'}`}>
            <div className="flex items-center justify-center lg:justify-start gap-3 mb-0 lg:mb-4">
              <div className={`p-2 rounded-lg ${role === 'admin' ? 'bg-blue-500/20 text-blue-400' : 'bg-amber-500/20 text-amber-400'}`}>
                {role === 'admin' ? <Shield size={16} /> : <Eye size={16} />}
              </div>
              <div className="hidden lg:block">
                <p className="text-[8px] font-black uppercase text-slate-500 tracking-[0.2em]">Tier</p>
                <h4 className="text-xs font-black uppercase tracking-widest">{role}</h4>
              </div>
            </div>
            <button onClick={() => setRole(role === 'admin' ? 'viewer' : 'admin')} className="hidden lg:flex w-full mt-2 py-2 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-all font-black text-[9px] uppercase tracking-widest items-center justify-center gap-2 text-white cursor-pointer">
              Switch <ArrowUpRight size={12} />
            </button>
            <button onClick={() => setRole(role === 'admin' ? 'viewer' : 'admin')} className="lg:hidden w-full h-8 flex items-center justify-center text-[8px] font-black text-slate-500 uppercase mt-1">
              {role[0]}
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 main-content overflow-y-auto">
        <div className="flex-1 p-6 lg:p-10">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center gap-3 mb-1">
                <span className="bg-emerald-500/10 text-emerald-600 text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest border border-emerald-500/20 flex items-center gap-1">
                  <span className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"></span> Network Live
                </span>
                <span className="text-slate-400 text-[10px] font-bold flex items-center gap-1">
                  <Calendar size={12}/> {currentTime.toLocaleDateString()}
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Intelligence Hub</h2>
            </motion.div>
            <div className="relative group">
              <div className="relative flex items-center bg-white rounded-xl shadow-sm border border-slate-200">
                <Search className="ml-4 text-slate-400" size={16}/>
                <input type="text" placeholder="Search..." className="pl-3 pr-6 py-3 bg-transparent border-none w-full md:w-72 outline-none font-bold text-xs text-slate-700" onChange={(e) => setSearchTerm(e.target.value)} />
              </div>
            </div>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {[
              { label: 'Vault Balance', val: stats.balance, color: 'blue', icon: <CreditCard size={14}/> },
              { label: 'Net Income', val: stats.income, color: 'emerald', icon: <TrendingUp size={14}/> },
              { label: 'Outgoings', val: stats.expenses, color: 'rose', icon: <Zap size={14}/> }
            ].map((card) => (
              <div key={card.label} className="compact-card p-6 group relative overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-slate-400 text-[9px] font-black uppercase tracking-widest">{card.label}</p>
                  <div className={`p-2 rounded-lg bg-slate-50 text-slate-900 group-hover:bg-blue-600 group-hover:text-white transition-all`}>{card.icon}</div>
                </div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tighter">${card.val.toLocaleString()}</h3>
                <div className="absolute bottom-0 left-0 h-1 bg-blue-600 w-0 group-hover:w-full transition-all duration-500"></div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-10">
            <div className="compact-card p-6 md:p-8">
              <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-8 flex items-center gap-2">
                <Sparkles size={14} className="text-blue-500"/> Growth Matrix
              </h4>
              <div className="h-[220px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs><linearGradient id="glowBal" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/><stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/></linearGradient></defs>
                    <CartesianGrid strokeDasharray="6 6" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                    <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)'}}/>
                    <Area type="monotone" dataKey="bal" stroke="#3b82f6" strokeWidth={4} fill="url(#glowBal)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="compact-card p-6 md:p-8">
              <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-8 italic">Spending Mix</h4>
              <div className="flex flex-col sm:flex-row items-center gap-8">
                <div className="h-[200px] w-full sm:w-1/2">
                  <ResponsiveContainer><PieChart><Pie data={pieData} innerRadius={55} outerRadius={75} paddingAngle={8} dataKey="value">{pieData.map((e, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="none" />)}</Pie><Tooltip /></PieChart></ResponsiveContainer>
                </div>
                <div className="w-full sm:w-1/2 space-y-2">
                  {pieData.map((item, i) => (
                    <div key={i} className="flex justify-between items-center bg-slate-50/50 p-3 rounded-xl border border-slate-100/50">
                      <span className="text-[8px] font-black text-slate-500 flex items-center gap-2 uppercase tracking-widest"><div className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[i % COLORS.length]}}></div> {item.name}</span>
                      <span className="font-black text-slate-900 text-xs">${item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <section className="xl:col-span-2 compact-card p-6 md:p-8">
              <div className="flex justify-between items-center mb-8">
                <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest">Transactions</h4>
                {role === 'admin' ? (
                  <button className="bg-slate-900 text-white px-4 py-2 rounded-xl font-black text-[9px] uppercase cursor-pointer">Add +</button>
                ) : (
                  <div className="text-slate-400 flex items-center gap-2 font-black text-[9px] uppercase bg-slate-100 px-3 py-1.5 rounded-lg border border-dashed"><Lock size={12} /> Lock</div>
                )}
              </div>
              <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {filteredTransactions.map((t) => (
                  <div key={t.id} className="flex justify-between items-center p-4 bg-slate-50/30 rounded-2xl border border-transparent hover:border-slate-100 transition-all">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs ${t.type === 'income' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>{t.category[0]}</div>
                      <div>
                        <p className="font-black text-slate-800 text-[11px]">{t.category}</p>
                        <p className="text-[8px] text-slate-400 font-bold uppercase">{t.date}</p>
                      </div>
                    </div>
                    <p className={`text-xs font-black ${t.type === 'income' ? 'text-emerald-500' : 'text-slate-800'}`}>
                      {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-6">
              <div className={`p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden transition-all duration-700 ${role === 'admin' ? 'bg-gradient-to-br from-blue-600 to-indigo-800' : 'bg-slate-900'}`}>
                <Lightbulb className="mb-4 text-white/50" size={24} />
                <h4 className="text-sm font-black mb-4 uppercase tracking-widest">Audit Insight</h4>
                <div className="space-y-4 text-[10px] font-bold opacity-80 uppercase leading-relaxed">
                  <p className="flex justify-between border-b border-white/10 pb-2">Top Outlier: <span className="text-white underline">{insights.highestCategory}</span></p>
                  <p className="flex justify-between">Status: <span className="bg-emerald-400/20 text-emerald-400 px-2 py-0.5 rounded-full text-[7px]">Secure</span></p>
                </div>
              </div>
              <div className="compact-card p-6">
                <h4 className="text-[8px] font-black uppercase text-slate-400 mb-4 flex items-center gap-2"><Globe size={10}/> Network</h4>
                <p className="text-[9px] font-bold text-slate-500 leading-relaxed uppercase">Encryption: AES-256 Active</p>
              </div>
            </section>
          </div>
        </div>

        <footer className="mt-auto border-t border-slate-200 bg-white/80 p-8 lg:px-14">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-col items-center md:items-start">
               <span className="text-xs font-black text-slate-900">VaultFlow v1.2</span>
               <p className="text-[8px] font-bold uppercase text-slate-400">© 2026 Financial Systems</p>
            </div>
            <div className="flex gap-6 text-[9px] font-black uppercase text-slate-500">
              <span className="hover:text-blue-600 cursor-pointer">Privacy</span>
              <span className="hover:text-blue-600 cursor-pointer">Security</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;