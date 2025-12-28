
import React from 'react';
import { MonthlyData, CurrencyCode } from '../types';
import { Trash2, Calendar, ChevronRight } from 'lucide-react';

interface EarningListProps {
  groups: MonthlyData[];
  onDelete: (id: string) => void;
  currency: CurrencyCode;
}

const EarningList: React.FC<EarningListProps> = ({ groups, onDelete, currency }) => {
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  });

  if (groups.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
        <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-4" />
        <h3 className="text-slate-900 font-semibold">No earnings recorded</h3>
        <p className="text-slate-500 text-sm mt-1">Start by adding your first payment</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {groups.map((group) => (
        <div key={group.sortKey} className="space-y-3">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">{group.month}</h3>
            <span className="text-sm font-bold text-slate-900 bg-slate-100 px-3 py-1 rounded-full">
              {formatter.format(group.total)}
            </span>
          </div>
          
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            {group.earnings.map((earning, idx) => (
              <div 
                key={earning.id}
                className={`flex items-center justify-between p-4 group transition-colors hover:bg-slate-50 ${idx !== group.earnings.length - 1 ? 'border-b border-slate-100' : ''}`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-xs">
                    {new Date(earning.date).getDate()}
                  </div>
                  <div>
                    <div className="text-slate-900 font-semibold">{earning.note || 'General Project'}</div>
                    <div className="text-xs text-slate-400 flex items-center gap-1">
                      {new Date(earning.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="font-bold text-slate-900">{formatter.format(earning.amount)}</div>
                  </div>
                  <button 
                    onClick={() => {
                      if (confirm('Delete this entry?')) onDelete(earning.id);
                    }}
                    className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default EarningList;
