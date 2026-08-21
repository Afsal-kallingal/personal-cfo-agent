import React from 'react';

interface MetricCardProps {
  id?: string;
  title: string;
  value: string;
  changePct?: number;
  periodLabel?: string;
  status?: 'GROWTH' | 'OPTIMAL' | 'ELEVATED' | 'CONTROLLED' | 'HEALTHY' | 'ALERT';
  subtitle?: string;
  icon?: string;
  onClick?: () => void;
  highlight?: boolean;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  id,
  title,
  value,
  changePct,
  periodLabel,
  status,
  subtitle,
  icon,
  onClick,
  highlight
}) => {
  return (
    <div
      id={id}
      onClick={onClick}
      className={`glass-panel p-5 rounded-xl flex flex-col justify-between transition-all duration-300 relative overflow-hidden ${
        onClick ? 'cursor-pointer hover:border-[#383838] active:scale-[0.99]' : ''
      } ${highlight ? 'border-[#D4AF37]/50 shadow-[0_0_20px_rgba(212,175,55,0.12)]' : ''}`}
    >
      {/* Top row */}
      <div className="flex justify-between items-start mb-2">
        <span className="text-[11px] font-bold tracking-wider text-[#A3A3A3] uppercase">
          {title}
        </span>
        {icon && (
          <span className="material-symbols-outlined text-[18px] text-[#737373]">
            {icon}
          </span>
        )}
      </div>

      {/* Main value */}
      <div className="my-1">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F5F5]">
          {value}
        </h2>
      </div>

      {/* Bottom meta / trend row */}
      <div className="flex items-center justify-between pt-2 border-t border-[#1F1F1F] text-xs font-mono">
        {changePct !== undefined && periodLabel ? (
          <div className="flex items-center gap-1.5">
            <span
              className={`flex items-center font-bold text-[11px] ${
                changePct >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'
              }`}
            >
              <span className="material-symbols-outlined text-[14px]">
                {changePct >= 0 ? 'trending_up' : 'trending_down'}
              </span>
              {periodLabel}
            </span>
          </div>
        ) : subtitle ? (
          <span className="text-[#A3A3A3] text-[11px]">{subtitle}</span>
        ) : (
          <span className="text-[#737373] text-[11px]">Aggregated</span>
        )}

        {status && (
          <span
            className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded font-mono ${
              status === 'GROWTH' || status === 'HEALTHY' || status === 'OPTIMAL'
                ? 'bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30'
                : status === 'ELEVATED' || status === 'ALERT'
                ? 'bg-[#EF4444]/15 text-[#EF4444] border border-[#EF4444]/30'
                : 'bg-[#1E1E1E] text-[#A3A3A3] border border-[#2E2E2E]'
            }`}
          >
            {status}
          </span>
        )}
      </div>
    </div>
  );
};
