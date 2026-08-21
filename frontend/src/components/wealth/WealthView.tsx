import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api, formatCurrency } from '../../services/apiService';
import { AssetClassHolding } from '../../types/api';

export const WealthView: React.FC = () => {
  const { currency, setIsExecuteStrategyModalOpen, setSelectedStrategyId } = useAuth();
  const [assetClasses, setAssetClasses] = useState<AssetClassHolding[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);
    api.getWealthHoldings()
      .then(res => {
        if (res?.data) {
          if (Array.isArray(res.data)) {
            setAssetClasses(res.data);
          } else if (Array.isArray((res.data as any).assetClasses)) {
            setAssetClasses((res.data as any).assetClasses);
          } else {
            setAssetClasses([]);
          }
        }
        setLoading(false);
      })
      .catch(() => {
        setAssetClasses([]);
        setLoading(false);
      });
  }, []);

  const totalAUM = Array.isArray(assetClasses)
    ? assetClasses.reduce((acc, a) => acc + (a.valuation || 0), 0)
    : 0;

  return (
    <div className="space-y-6 sm:space-y-8 pb-16">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="material-symbols-outlined text-[#D4AF37] text-[18px]">account_balance</span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#A3A3A3] font-semibold">
              Institutional Asset Registry
            </span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#F5F5F5]">
            Wealth & Portfolio Allocations
          </h1>
          <p className="text-xs text-[#A3A3A3] mt-0.5">
            Real-time equity valuations, private asset appraisal, and treasury yield schedules.
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedStrategyId('ins_strat_03');
            setIsExecuteStrategyModalOpen(true);
          }}
          className="w-full sm:w-auto px-4 py-2 rounded-lg bg-[#D4AF37] text-[#0A0A0A] font-semibold text-xs tracking-wider uppercase hover:bg-[#F5E6AD] transition-all flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(212,175,55,0.2)] active:scale-98"
        >
          <span className="material-symbols-outlined text-[16px]">sync_alt</span>
          Simulate Rebalance
        </button>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="glass-panel p-4 sm:p-6 rounded-xl space-y-1">
          <span className="text-[10px] sm:text-[11px] font-mono text-[#A3A3A3] uppercase">Total Portfolio AUM</span>
          <div className="font-serif text-xl sm:text-3xl font-bold text-[#F5F5F5] truncate">
            {formatCurrency(totalAUM, currency)}
          </div>
          <div className="text-[10px] sm:text-[11px] font-mono text-[#10B981] font-bold pt-1">
            +2.4% YTD Unrealized
          </div>
        </div>

        <div className="glass-panel p-4 sm:p-6 rounded-xl space-y-1">
          <span className="text-[10px] sm:text-[11px] font-mono text-[#A3A3A3] uppercase">Blended Annual Yield</span>
          <div className="font-serif text-xl sm:text-3xl font-bold text-[#D4AF37] truncate">
            5.42%
          </div>
          <div className="text-[10px] sm:text-[11px] font-mono text-[#737373] pt-1 truncate">
            Dividend + Real Estate Rental
          </div>
        </div>

        <div className="glass-panel p-4 sm:p-6 rounded-xl space-y-1">
          <span className="text-[10px] sm:text-[11px] font-mono text-[#A3A3A3] uppercase">Risk Level</span>
          <div className="font-serif text-xl sm:text-3xl font-bold text-[#10B981] truncate">
            Moderate-Low
          </div>
          <div className="text-[10px] sm:text-[11px] font-mono text-[#737373] pt-1 truncate">
            Sovereign Buffer Protected
          </div>
        </div>
      </div>

      {/* Asset Classes Breakdown */}
      <div className="space-y-4 sm:space-y-6">
        {assetClasses.map(ac => (
          <div key={ac.id} className="glass-panel p-4 sm:p-6 rounded-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#1F1F1F]">
              <div>
                <h3 className="font-serif text-base sm:text-lg font-bold text-[#F5F5F5]">{ac.name}</h3>
                <span className="text-[11px] sm:text-xs font-mono text-[#737373]">
                  Yield: {ac.yieldRatePct}% | Risk: {ac.riskRating}
                </span>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 mt-1 sm:mt-0">
                <div className="text-left sm:text-right">
                  <div className="font-serif text-sm sm:text-base font-bold text-[#F5F5F5]">
                    {formatCurrency(ac.valuation, currency)}
                  </div>
                  <span className="text-[11px] sm:text-xs font-mono text-[#D4AF37] font-bold">
                    {ac.allocationPct}% of Portfolio
                  </span>
                </div>
              </div>
            </div>

            {/* Holdings Table */}
            <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
              <table className="w-full text-left text-xs font-mono min-w-[460px]">
                <thead>
                  <tr className="text-[#737373] uppercase tracking-wider border-b border-[#1F1F1F]">
                    <th className="pb-2 font-semibold">Asset / Holding</th>
                    <th className="pb-2 font-semibold">Ticker / Ref</th>
                    <th className="pb-2 font-semibold">Unrealized Gain</th>
                    <th className="pb-2 font-semibold text-right">Current Valuation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1A1A1A]">
                  {ac.holdings.map((h, idx) => (
                    <tr key={idx} className="hover:bg-[#161616] transition-colors">
                      <td className="py-2.5 font-sans font-medium text-[#F5F5F5]">{h.name}</td>
                      <td className="py-2.5 text-[#A3A3A3]">{h.ticker}</td>
                      <td className="py-2.5 text-[#10B981] font-bold">+{h.gainPct}%</td>
                      <td className="py-2.5 text-right font-bold text-[#F5F5F5] whitespace-nowrap">
                        {formatCurrency(h.value, currency)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
