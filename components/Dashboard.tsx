
import React from 'react';
import { DollarSign, TrendingUp, Calendar, CreditCard } from 'lucide-react';
import { CurrencyCode, SUPPORTED_CURRENCIES } from '../types';

interface DashboardProps {
  stats: {
    total: number;
    currentMonthTotal: number;
  };
  currency: CurrencyCode;
}

const Dashboard: React.FC<DashboardProps> = ({ stats, currency }) => {
  const currentCurrency = SUPPORTED_CURRENCIES.find(c => c.code === currency) || SUPPORTED_CURRENCIES[0];
  
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-6 rounded-2xl text-white shadow-lg shadow-indigo-100">
        <div className="flex items-center justify-between mb-4">
          <span className="text-indigo-100 text-sm font-medium">Total Revenue ({currency})</span>
          <div className="bg-white/20 p-2 rounded-lg">
            <CreditCard className="w-5 h-5 text-white" />
          </div>
        </div>
        <div className="text-3xl font-bold mb-1">
          {formatter.format(stats.total)}
        </div>
        <div className="flex items-center gap-1 text-xs text-indigo-100/80">
          <TrendingUp className="w-3 h-3" />
          <span>Lifetime cumulative earnings</span>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <span className="text-slate-500 text-sm font-medium">This Month</span>
          <div className="bg-emerald-100 p-2 rounded-lg">
            <Calendar className="w-5 h-5 text-emerald-600" />
          </div>
        </div>
        <div className="text-3xl font-bold text-slate-900 mb-1">
          {formatter.format(stats.currentMonthTotal)}
        </div>
        <div className="flex items-center gap-1 text-xs text-slate-400">
          <span>Active billing period in {currentCurrency.label}</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
