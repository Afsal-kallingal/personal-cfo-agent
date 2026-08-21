import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api, formatCurrency } from '../../services/apiService';
import { WealthForecastData } from '../../types/api';

export const DetailedModelModal: React.FC = () => {
  const { currency, isDetailedModelModalOpen, setIsDetailedModelModalOpen } = useAuth();
  const [forecast, setForecast] = useState<WealthForecastData | null>(null);

  useEffect(() => {
    if (isDetailedModelModalOpen) {
      api.getWealthForecast().then(res => setForecast(res.data));
    }
  }, [isDetailedModelModalOpen]);

  if (!isDetailedModelModalOpen || !forecast) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel w-full max-w-2xl rounded-xl p-6 sm:p-8 border border-[#2A2A2A] shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-start pb-4 border-b border-[#1F1F1F]">
          <div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#D4AF37] text-[20px]">query_stats</span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37] font-bold">
                Monte Carlo Simulation Engine
              </span>
            </div>
            <h3 className="font-serif text-xl font-bold text-[#F5F5F5] mt-1">
              24-Month Wealth Projection Model
            </h3>
          </div>
          <button
            onClick={() => setIsDetailedModelModalOpen(false)}
            className="text-[#737373] hover:text-[#F5F5F5] p-1.5 rounded-lg hover:bg-[#1C1C1C]"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Confidence Interval Bento */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 rounded-lg bg-[#141414] border border-[#242424] space-y-1">
            <span className="text-[10px] font-mono text-[#EF4444] uppercase font-bold">
              P10 Bearish (95% CI)
            </span>
            <div className="font-serif text-lg font-bold text-[#F5F5F5]">
              {formatCurrency(forecast.confidenceInterval95.p10_bearish, currency)}
            </div>
            <p className="text-[10px] text-[#737373]">Recessionary macro scenario</p>
          </div>

          <div className="p-4 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/30 space-y-1">
            <span className="text-[10px] font-mono text-[#D4AF37] uppercase font-bold">
              P50 Expected Baseline
            </span>
            <div className="font-serif text-lg font-bold text-[#D4AF37]">
              {formatCurrency(forecast.confidenceInterval95.p50_expected, currency)}
            </div>
            <p className="text-[10px] text-[#A3A3A3]">Standard market trajectory</p>
          </div>

          <div className="p-4 rounded-lg bg-[#141414] border border-[#242424] space-y-1">
            <span className="text-[10px] font-mono text-[#10B981] uppercase font-bold">
              P90 Bullish (95% CI)
            </span>
            <div className="font-serif text-lg font-bold text-[#F5F5F5]">
              {formatCurrency(forecast.confidenceInterval95.p90_bullish, currency)}
            </div>
            <p className="text-[10px] text-[#737373]">Accelerated rate cuts + tech alpha</p>
          </div>
        </div>

        {/* Quarterly Breakdown Table */}
        <div className="space-y-3">
          <h4 className="font-serif text-base font-bold text-[#F5F5F5]">
            Quarterly Valuation Rollup
          </h4>
          <div className="overflow-x-auto rounded-lg border border-[#242424]">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="bg-[#161616] text-[#737373] border-b border-[#242424] uppercase">
                  <th className="p-3 font-semibold">Timeframe</th>
                  <th className="p-3 font-semibold">Projected AUM</th>
                  <th className="p-3 font-semibold">Cumulative Growth</th>
                  <th className="p-3 font-semibold text-right">Net Value Added</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A1A1A]">
                {forecast.quarters.map((q, idx) => (
                  <tr key={idx} className="hover:bg-[#181818] transition-colors">
                    <td className="p-3 font-bold text-[#F5F5F5]">{q.quarter}</td>
                    <td className="p-3 font-sans text-[#A3A3A3]">
                      {formatCurrency(q.projectedAUM, currency)}
                    </td>
                    <td className="p-3 text-[#10B981] font-bold">+{q.changePct}%</td>
                    <td className="p-3 text-right text-[#D4AF37] font-bold">
                      +{formatCurrency(q.netGain, currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Close Button */}
        <div className="flex justify-end pt-2">
          <button
            onClick={() => setIsDetailedModelModalOpen(false)}
            className="px-5 py-2.5 rounded-lg bg-[#161616] hover:bg-[#222222] border border-[#262626] text-xs font-mono text-[#F5F5F5] transition-colors"
          >
            Close Model Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
