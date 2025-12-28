
import React, { useState, useEffect, useMemo } from 'react';
import { Earning, MonthlyData, CurrencyCode, SUPPORTED_CURRENCIES } from './types';
import Dashboard from './components/Dashboard';
import EarningForm from './components/EarningForm';
import EarningList from './components/EarningList';
import EarningChart from './components/EarningChart';
import GeminiInsights from './components/GeminiInsights';
import { PlusCircle, Wallet, List, BarChart3, Globe } from 'lucide-react';

const App: React.FC = () => {
  const [earnings, setEarnings] = useState<Earning[]>([]);
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'list' | 'chart'>('dashboard');
  const [showForm, setShowForm] = useState(false);

  // Load from local storage
  useEffect(() => {
    const savedEarnings = localStorage.getItem('freelance_earnings');
    if (savedEarnings) {
      setEarnings(JSON.parse(savedEarnings));
    }
    const savedCurrency = localStorage.getItem('freelance_currency') as CurrencyCode;
    if (savedCurrency && SUPPORTED_CURRENCIES.find(c => c.code === savedCurrency)) {
      setCurrency(savedCurrency);
    }
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('freelance_earnings', JSON.stringify(earnings));
  }, [earnings]);

  useEffect(() => {
    localStorage.setItem('freelance_currency', currency);
  }, [currency]);

  const addEarning = (earning: Omit<Earning, 'id'>) => {
    const newEarning = { ...earning, id: crypto.randomUUID() };
    setEarnings(prev => [newEarning, ...prev]);
    setShowForm(false);
  };

  const deleteEarning = (id: string) => {
    setEarnings(prev => prev.filter(e => e.id !== id));
  };

  const monthlyGroups = useMemo(() => {
    const groups: Record<string, MonthlyData> = {};
    
    earnings.forEach(e => {
      const date = new Date(e.date);
      const monthLabel = date.toLocaleString('default', { month: 'short', year: 'numeric' });
      const sortKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      
      if (!groups[sortKey]) {
        groups[sortKey] = {
          month: monthLabel,
          total: 0,
          earnings: [],
          sortKey
        };
      }
      groups[sortKey].total += e.amount;
      groups[sortKey].earnings.push(e);
    });

    return Object.values(groups).sort((a, b) => b.sortKey.localeCompare(a.sortKey));
  }, [earnings]);

  const stats = useMemo(() => {
    const total = earnings.reduce((sum, e) => sum + e.amount, 0);
    const now = new Date();
    const currentMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const currentMonthTotal = earnings
      .filter(e => e.date.startsWith(currentMonthKey))
      .reduce((sum, e) => sum + e.amount, 0);

    return { total, currentMonthTotal };
  }, [earnings]);

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight hidden sm:block">FreelanceFlow</h1>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none">
                <Globe className="h-3.5 w-3.5 text-slate-400" />
              </div>
              <select 
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="pl-7 pr-2 py-1.5 bg-slate-100 hover:bg-slate-200 border-transparent text-slate-700 text-xs font-bold rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all cursor-pointer appearance-none uppercase"
              >
                {SUPPORTED_CURRENCIES.map(c => (
                  <option key={c.code} value={c.code}>{c.code}</option>
                ))}
              </select>
            </div>

            <button 
              onClick={() => setShowForm(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-full flex items-center gap-2 text-sm font-semibold transition-all shadow-sm active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden xs:inline">Add Earning</span>
              <span className="xs:hidden">Add</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 pt-6 space-y-6">
        {/* Navigation Tabs (Mobile optimized) */}
        <div className="flex bg-slate-200/50 p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === 'dashboard' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600'}`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('list')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === 'list' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600'}`}
          >
            History
          </button>
          <button 
            onClick={() => setActiveTab('chart')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === 'chart' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600'}`}
          >
            Analytics
          </button>
        </div>

        {/* Content Area */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <Dashboard stats={stats} currency={currency} />
            <GeminiInsights earnings={earnings} />
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-indigo-500" />
                Quick Glance
              </h3>
              <EarningChart data={monthlyGroups} currency={currency} compact />
            </div>
          </div>
        )}

        {activeTab === 'list' && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            <EarningList groups={monthlyGroups} currency={currency} onDelete={deleteEarning} />
          </div>
        )}

        {activeTab === 'chart' && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-800 mb-6">Earnings Over Time</h3>
              <EarningChart data={monthlyGroups} currency={currency} />
            </div>
          </div>
        )}
      </main>

      {/* Form Modal */}
      {showForm && (
        <EarningForm 
          onAdd={addEarning} 
          onClose={() => setShowForm(false)} 
          currency={currency}
        />
      )}

      {/* Persistent Bottom Nav (Mobile Only Feel) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-6 py-4 flex justify-between md:hidden z-40">
        <button onClick={() => setActiveTab('dashboard')} className={`flex flex-col items-center gap-1 ${activeTab === 'dashboard' ? 'text-indigo-600' : 'text-slate-400'}`}>
          <Wallet className="w-6 h-6" />
          <span className="text-[10px] font-medium">Wallet</span>
        </button>
        <button onClick={() => setActiveTab('list')} className={`flex flex-col items-center gap-1 ${activeTab === 'list' ? 'text-indigo-600' : 'text-slate-400'}`}>
          <List className="w-6 h-6" />
          <span className="text-[10px] font-medium">History</span>
        </button>
        <button onClick={() => setActiveTab('chart')} className={`flex flex-col items-center gap-1 ${activeTab === 'chart' ? 'text-indigo-600' : 'text-slate-400'}`}>
          <BarChart3 className="w-6 h-6" />
          <span className="text-[10px] font-medium">Stats</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
