import React, { useState, useEffect } from 'react';
import { api, formatCurrency } from '../../services/apiService';
import { NetWorthPoint, CurrencyCode } from '../../types/api';

interface NetWorthTrendChartProps {
  currency: CurrencyCode;
}

export const NetWorthTrendChart: React.FC<NetWorthTrendChartProps> = ({ currency }) => {
  const [data, setData] = useState<NetWorthPoint[]>([]);
  const [hoveredPoint, setHoveredPoint] = useState<NetWorthPoint | null>(null);

  useEffect(() => {
    api.getNetWorthTrend('1Y').then(res => {
      setData(res?.data || []);
    }).catch(() => setData([]));
  }, []);

  // SVG Coordinates calculation
  const width = 500;
  const height = 180;
  const paddingX = 40;
  const paddingY = 25;

  const minVal = data.length ? Math.min(...data.map(d => d.netWorth)) * 0.95 : 10000000;
  const maxVal = data.length ? Math.max(...data.map(d => d.netWorth)) * 1.05 : 13000000;

  const getCoordinates = (index: number, val: number) => {
    const x = paddingX + (index / Math.max(1, data.length - 1)) * (width - paddingX * 2);
    const y = height - paddingY - ((val - minVal) / Math.max(1, maxVal - minVal)) * (height - paddingY * 2);
    return { x, y };
  };

  const points = data.map((d, i) => getCoordinates(i, d.netWorth));
  const pathD = points.reduce((acc, pt, i) => (i === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`), '');
  const areaD = points.length ? `${pathD} L ${points[points.length - 1].x} ${height - paddingY} L ${points[0].x} ${height - paddingY} Z` : '';

  return (
    <div className="glass-panel p-4 sm:p-6 rounded-xl flex flex-col h-full relative overflow-hidden">
      <div className="flex justify-between items-start mb-3 sm:mb-4">
        <div>
          <h3 className="font-serif text-base sm:text-lg font-bold text-[#F5F5F5]">Net Worth Trend</h3>
          <p className="text-[11px] sm:text-xs text-[#A3A3A3] mt-0.5">Historical Valuation & Trajectory</p>
        </div>
        <div className="text-right">
          <span className="text-xs sm:text-sm font-mono font-bold text-[#10B981] bg-[#10B981]/15 px-2 py-0.5 rounded border border-[#10B981]/30">
            +14.8% (12M)
          </span>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="flex-1 w-full min-h-[160px] sm:min-h-[190px] relative">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="netWorthGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="glow" />
              <feComposite in="SourceGraphic" in2="glow" operator="over" />
            </filter>
          </defs>

          {/* Grid lines */}
          <line x1={paddingX} y1={paddingY} x2={width - paddingX} y2={paddingY} stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
          <line x1={paddingX} y1={height / 2} x2={width - paddingX} y2={height / 2} stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
          <line x1={paddingX} y1={height - paddingY} x2={width - paddingX} y2={height - paddingY} stroke="rgba(255,255,255,0.1)" />

          {/* Area Fill */}
          {areaD && <path d={areaD} fill="url(#netWorthGradient)" />}

          {/* Glowing Line */}
          {pathD && (
            <path
              d={pathD}
              fill="none"
              stroke="#10B981"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#glow)"
            />
          )}

          {/* Interactive Data Points */}
          {data.map((d, i) => {
            const pt = points[i];
            if (!pt) return null;
            const isHovered = hoveredPoint?.date === d.date;

            return (
              <g key={i} className="cursor-pointer" onClick={() => setHoveredPoint(isHovered ? null : d)} onMouseEnter={() => setHoveredPoint(d)} onMouseLeave={() => setHoveredPoint(null)}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isHovered ? 6 : 4}
                  className="transition-all duration-200"
                  fill={isHovered ? '#D4AF37' : '#10B981'}
                  stroke="#0D0D0D"
                  strokeWidth="2"
                />
                {/* Date label underneath */}
                <text
                  x={pt.x}
                  y={height - 6}
                  textAnchor="middle"
                  fill="#A3A3A3"
                  opacity={isHovered ? 1 : 0.6}
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {d.date.replace('202', "'2")}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Hover Tooltip Overlay */}
        {hoveredPoint && (
          <div className="absolute top-1 left-1/2 -translate-x-1/2 bg-[#141414] border border-[#10B981]/50 px-2.5 py-1 rounded-lg text-[11px] font-mono shadow-xl pointer-events-none flex items-center gap-2">
            <span className="text-[#A3A3A3]">{hoveredPoint.date}:</span>
            <span className="text-[#10B981] font-bold">{formatCurrency(hoveredPoint.netWorth, currency)}</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-[#737373] pt-2 border-t border-[#1F1F1F]">
        <span>Sovereign Risk Adjusted</span>
        <span className="text-[#D4AF37]">Confidence 98.4%</span>
      </div>
    </div>
  );
};
