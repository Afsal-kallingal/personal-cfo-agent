import React from 'react';
import { AllocationCategory, CurrencyCode } from '../../types/api';
import { formatCurrency } from '../../services/apiService';

interface AssetAllocationDonutProps {
  categories: AllocationCategory[];
  totalValuation: number;
  currency: CurrencyCode;
}

export const AssetAllocationDonut: React.FC<AssetAllocationDonutProps> = ({
  categories,
  totalValuation,
  currency
}) => {
  // Compute SVG Donut arcs
  const size = 180;
  const strokeWidth = 24;
  const radius = (size - strokeWidth) / 2;
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;

  let accumulatedPercent = 0;

  return (
    <div className="glass-panel p-4 sm:p-6 rounded-xl flex flex-col h-full relative">
      <div className="flex justify-between items-center mb-3 sm:mb-4">
        <div>
          <h3 className="font-serif text-base sm:text-lg font-bold text-[#F5F5F5]">Asset Allocation</h3>
          <p className="text-[11px] sm:text-xs text-[#A3A3A3] mt-0.5">Distribution & Risk Balance</p>
        </div>
        <span className="text-[10px] sm:text-xs font-mono font-bold text-[#D4AF37] bg-[#D4AF37]/15 px-2 py-0.5 rounded border border-[#D4AF37]/30">
          Balanced
        </span>
      </div>

      <div className="flex-1 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 py-1 sm:py-2">
        {/* SVG Donut Circle */}
        <div className="relative w-36 h-36 sm:w-40 sm:h-40 flex items-center justify-center shrink-0">
          <svg className="w-full h-full transform -rotate-90" viewBox={`0 0 ${size} ${size}`}>
            {/* Background Track */}
            <circle
              cx={center}
              cy={center}
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth={strokeWidth}
            />

            {/* Segments */}
            {categories.map((cat) => {
              const strokeDasharray = `${(cat.percentage / 100) * circumference} ${circumference}`;
              const strokeDashoffset = -((accumulatedPercent / 100) * circumference);
              accumulatedPercent += cat.percentage;

              return (
                <circle
                  key={cat.id}
                  cx={center}
                  cy={center}
                  r={radius}
                  fill="none"
                  stroke={cat.color}
                  strokeWidth={strokeWidth}
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="butt"
                  className="transition-all duration-500 hover:opacity-90 cursor-pointer"
                />
              );
            })}
          </svg>

          {/* Central Total Label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-2">
            <span className="text-[9px] sm:text-[10px] font-mono tracking-wider text-[#737373] uppercase">
              Total
            </span>
            <span className="font-serif text-sm sm:text-base font-bold text-[#F5F5F5] truncate max-w-full">
              {formatCurrency(totalValuation, currency)}
            </span>
          </div>
        </div>

        {/* Legend List */}
        <div className="flex-1 w-full space-y-1.5 sm:space-y-2">
          {categories.map(cat => (
            <div
              key={cat.id}
              className="flex items-center justify-between p-1.5 sm:p-2 rounded-lg bg-[#161616] border border-[#242424] hover:border-[#383838] transition-colors text-[11px] sm:text-xs font-mono"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: cat.color }}
                ></span>
                <span className="text-[#F5F5F5] font-sans font-medium truncate">
                  {cat.name}
                </span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                <span className="text-[#A3A3A3]">
                  {formatCurrency(cat.amount, currency)}
                </span>
                <span className="font-bold text-[#F5F5F5] w-7 sm:w-9 text-right">
                  {cat.percentage}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
