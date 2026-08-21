import React, { useState, useEffect } from 'react';
import { api, formatCurrency } from '../../services/apiService';
import { CashFlowPoint, CurrencyCode } from '../../types/api';

interface CashFlowChartProps {
  currency: CurrencyCode;
}

export const CashFlowChart: React.FC<CashFlowChartProps> = ({ currency }) => {
  const [timeframe, setTimeframe] = useState<'1M' | '3M' | '6M'>('6M');
  const [data, setData] = useState<CashFlowPoint[]>([]);
  const [hoveredMonth, setHoveredMonth] = useState<CashFlowPoint | null>(null);

  useEffect(() => {
    api.getCashFlowSeries(timeframe).then(res => {
      setData(res?.data || []);
    }).catch(() => setData([]));
  }, [timeframe]);

  const maxVal = Math.max(...data.map(d => Math.max(d.income, d.expense)), 300000);

  return (
    <div className="glass-panel p-4 sm:p-6 rounded-xl flex flex-col h-full relative overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-start mb-4 sm:mb-6">
        <div>
          <h3 className="font-serif text-base sm:text-lg font-bold text-[#F5F5F5]">Cash Flow</h3>
          <p className="text-[11px] sm:text-xs text-[#A3A3A3] mt-0.5">Income vs Expenses (MTD)</p>
        </div>
        <div className="flex gap-1 bg-[#161616] border border-[#262626] p-0.5 rounded-lg">
          {(['1M', '3M', '6M'] as const).map(tf => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-2 sm:px-2.5 py-1 rounded text-[10px] sm:text-[11px] font-mono font-bold transition-all ${
                timeframe === tf
                  ? 'bg-[#222222] text-[#D4AF37] shadow-sm'
                  : 'text-[#737373] hover:text-[#F5F5F5]'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Hover Card Display */}
      {hoveredMonth && (
        <div className="mb-3 px-2.5 sm:px-3 py-2 rounded-lg bg-[#181818] border border-[#2A2A2A] flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-xs font-mono animate-fadeIn">
          <span className="text-[#D4AF37] font-bold">{hoveredMonth.month}</span>
          <div className="flex flex-wrap gap-2 sm:gap-4">
            <span className="text-[#10B981]">In: {formatCurrency(hoveredMonth.income, currency)}</span>
            <span className="text-[#EF4444]">Out: {formatCurrency(hoveredMonth.expense, currency)}</span>
            <span className="text-[#F5F5F5] font-bold">Net: +{formatCurrency(hoveredMonth.net, currency)}</span>
          </div>
        </div>
      )}

      {/* Visual Chart Bars Canvas */}
      <div className="flex-1 min-h-[160px] sm:min-h-[190px] w-full flex items-end justify-between gap-1.5 sm:gap-3 pt-4 sm:pt-6 pb-2 relative">
        {/* Background Grid Lines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-40 pb-6">
          <div className="border-b border-[#222222] w-full"></div>
          <div className="border-b border-[#222222] w-full"></div>
          <div className="border-b border-[#222222] w-full"></div>
        </div>

        {data.map((item, idx) => {
          const incomeHeight = Math.max(12, (item.income / maxVal) * 100);
          const expenseHeight = Math.max(12, (item.expense / maxVal) * 100);
          const isSelected = hoveredMonth?.month === item.month;

          return (
            <div
              key={idx}
              onClick={() => setHoveredMonth(isSelected ? null : item)}
              onMouseEnter={() => setHoveredMonth(item)}
              onMouseLeave={() => setHoveredMonth(null)}
              className="flex-1 flex flex-col items-center gap-1.5 sm:gap-2 group cursor-pointer relative z-10"
            >
              <div className="w-full flex items-end justify-center gap-1 sm:gap-1.5 h-32 sm:h-36">
                {/* Income Bar (Emerald) */}
                <div
                  style={{ height: `${incomeHeight}%` }}
                  className={`w-2.5 sm:w-3.5 rounded-t-sm transition-all duration-300 ${
                    isSelected
                      ? 'bg-[#10B981] shadow-[0_0_12px_rgba(16,185,129,0.8)]'
                      : 'bg-[#10B981]/30 border border-[#10B981]/60 group-hover:bg-[#10B981]/80'
                  }`}
                ></div>
                {/* Expense Bar (Ruby) */}
                <div
                  style={{ height: `${expenseHeight}%` }}
                  className={`w-2.5 sm:w-3.5 rounded-t-sm transition-all duration-300 ${
                    isSelected
                      ? 'bg-[#EF4444] shadow-[0_0_12px_rgba(239,68,68,0.8)]'
                      : 'bg-[#EF4444]/30 border border-[#EF4444]/60 group-hover:bg-[#EF4444]/80'
                  }`}
                ></div>
              </div>
              {/* Month Label */}
              <span className={`text-[9px] sm:text-[11px] font-mono transition-colors ${
                isSelected ? 'text-[#D4AF37] font-bold' : 'text-[#737373] group-hover:text-[#F5F5F5]'
              }`}>
                {item.month}
              </span>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 sm:gap-6 mt-2 sm:mt-3 pt-2.5 sm:pt-3 border-t border-[#1F1F1F] text-[10px] sm:text-[11px] font-mono text-[#A3A3A3]">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#10B981]"></span>
          <span>Income</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#EF4444]"></span>
          <span>Expenses</span>
        </div>
      </div>
    </div>
  );
};
