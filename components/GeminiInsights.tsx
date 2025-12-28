
import React, { useState, useEffect } from 'react';
import { Sparkles, RefreshCw, ChevronRight } from 'lucide-react';
import { Earning } from '../types';
import { getFinancialInsights } from '../services/geminiService';

interface GeminiInsightsProps {
  earnings: Earning[];
}

const GeminiInsights: React.FC<GeminiInsightsProps> = ({ earnings }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchInsights = async () => {
    if (earnings.length === 0) return;
    setLoading(true);
    const result = await getFinancialInsights(earnings);
    setInsight(result);
    setLoading(false);
  };

  useEffect(() => {
    if (earnings.length > 0 && !insight) {
      fetchInsights();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [earnings]);

  if (earnings.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl border border-indigo-100 shadow-sm overflow-hidden bg-gradient-to-tr from-white via-white to-indigo-50/30">
      <div className="p-4 border-b border-indigo-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600/10 p-1.5 rounded-lg">
            <Sparkles className="w-4 h-4 text-indigo-600" />
          </div>
          <span className="text-sm font-bold text-slate-800">AI Financial Insights</span>
        </div>
        <button 
          onClick={fetchInsights} 
          disabled={loading}
          className="text-indigo-600 hover:bg-indigo-50 p-1.5 rounded-full transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>
      
      <div className="p-5">
        {loading ? (
          <div className="space-y-3">
            <div className="h-4 bg-slate-100 rounded w-3/4 animate-pulse"></div>
            <div className="h-4 bg-slate-100 rounded w-1/2 animate-pulse"></div>
            <div className="h-4 bg-slate-100 rounded w-2/3 animate-pulse"></div>
          </div>
        ) : (
          <div className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap">
            {insight}
          </div>
        )}
      </div>
      
      <div className="px-5 py-3 bg-indigo-50/50 border-t border-indigo-50 flex items-center justify-between cursor-pointer group hover:bg-indigo-50 transition-colors">
        <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-widest">Powered by Gemini AI</span>
        <ChevronRight className="w-4 h-4 text-indigo-400 group-hover:translate-x-1 transition-transform" />
      </div>
    </div>
  );
};

export default GeminiInsights;
