import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api, formatCurrency } from '../../services/apiService';
import { StrategicInsight, MarketScenario, FinancialMemoryItem, WealthForecastData } from '../../types/api';

export const IntelligenceView: React.FC = () => {
  const { currency, setIsExecuteStrategyModalOpen, setSelectedStrategyId, setIsDetailedModelModalOpen } = useAuth();
  const [forecast, setForecast] = useState<WealthForecastData | null>(null);
  const [insights, setInsights] = useState<StrategicInsight[]>([]);
  const [scenarios, setScenarios] = useState<MarketScenario[]>([]);
  const [memory, setMemory] = useState<FinancialMemoryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      api.getWealthForecast(),
      api.getStrategicInsights(),
      api.getMarketScenarios(),
      api.getFinancialMemory()
    ]).then(([fcRes, insRes, scRes, memRes]) => {
      setForecast(fcRes?.data || null);
      setInsights(Array.isArray(insRes?.data) ? insRes.data : []);
      setScenarios(Array.isArray(scRes?.data) ? scRes.data : []);
      setMemory(Array.isArray(memRes?.data) ? memRes.data : []);
      setLoading(false);
    }).catch(() => {
      setLoading(false);
    });
  }, []);

  if (loading || !forecast) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-[#f2ca50] border-t-transparent animate-spin"></div>
          <span className="text-xs font-mono text-[#d0c5af]/70 uppercase tracking-wider">
            Loading Strategic Foresight Models...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="material-symbols-outlined text-[#D4AF37] text-[18px]">psychology</span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#A3A3A3] font-semibold">
              Autonomous Wealth Engine
            </span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#F5F5F5]">
            Strategic Intelligence & Foresight
          </h1>
          <p className="text-xs text-[#A3A3A3] mt-0.5">
            Algorithmic wealth projections, risk mitigation vectors, and autonomous financial memory.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-[#10B981] bg-[#10B981]/15 px-3 py-1.5 rounded-lg border border-[#10B981]/30 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping"></span>
            Models Calibrated Today
          </span>
        </div>
      </div>

      {/* 24-Month Wealth Forecast Hero Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-6">
          <div>
            <span className="text-[10px] font-mono font-bold text-[#A3A3A3] uppercase tracking-widest">
              24-Month Wealth Forecast
            </span>
            <div className="flex items-baseline gap-4 mt-2">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#F5F5F5]">
                +{forecast.projectedTotalGainPct}%
              </h2>
              <span className="text-sm font-mono text-[#10B981] font-bold">
                +{formatCurrency(forecast.quarters[3].netGain, currency)} Target Alpha
              </span>
            </div>
            <p className="text-xs text-[#A3A3A3] mt-1">
              Monte Carlo stochastic projection across equities, private yield, and sovereign debt.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsDetailedModelModalOpen(true)}
              className="px-4 py-2.5 rounded-lg bg-[#161616] hover:bg-[#1F1F1F] border border-[#262626] text-xs font-mono text-[#F5F5F5] transition-colors flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px] text-[#D4AF37]">query_stats</span>
              View Detailed Model
            </button>
          </div>
        </div>

        {/* Quarters Bar Indicator */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#1F1F1F]">
          {forecast.quarters.map((q, i) => (
            <div key={i} className="p-3.5 rounded-lg bg-[#161616] border border-[#242424] space-y-1">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-[#A3A3A3]">{q.quarter}</span>
                <span className="text-[#10B981] font-bold">+{q.changePct}%</span>
              </div>
              <div className="font-serif text-base font-bold text-[#F5F5F5]">
                {formatCurrency(q.projectedAUM, currency)}
              </div>
              <div className="text-[10px] font-mono text-[#737373]">
                Net: +{formatCurrency(q.netGain, currency)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Strategic Insights: Opportunities & Risk Flags */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#F5F5F5]">Strategic Opportunities & Risks</h3>
            <p className="text-xs text-[#A3A3A3] mt-0.5">Prioritized by algorithmic conviction score</p>
          </div>
          <span className="text-xs font-mono text-[#737373]">{insights.length} Signals Active</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {insights.map(ins => {
            const isOpp = ins.type === 'OPPORTUNITY';
            return (
              <div
                key={ins.id}
                className={`glass-panel p-6 rounded-xl flex flex-col justify-between transition-all duration-300 relative ${
                  isOpp ? 'hover:border-[#D4AF37]/50' : 'hover:border-[#EF4444]/50'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span
                      className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                        isOpp
                          ? 'bg-[#10B981]/15 text-[#10B981] border-[#10B981]/30'
                          : 'bg-[#EF4444]/15 text-[#EF4444] border-[#EF4444]/30'
                      }`}
                    >
                      {ins.type === 'OPPORTUNITY' ? 'Opportunity' : 'Risk Flag'}
                    </span>
                    <span className="text-xs font-mono text-[#737373]">
                      Conviction: {(ins.confidenceScore * 100).toFixed(0)}%
                    </span>
                  </div>

                  <h4 className="font-serif text-base font-bold text-[#F5F5F5] mb-1.5">
                    {ins.title}
                  </h4>
                  <p className="text-xs text-[#A3A3A3] leading-relaxed">
                    {ins.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#1F1F1F] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-[#737373] uppercase">Impact</span>
                    <div
                      className={`text-sm font-mono font-bold ${
                        ins.potentialGain ? 'text-[#10B981]' : 'text-[#EF4444]'
                      }`}
                    >
                      {ins.potentialGain || ins.potentialImpact}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedStrategyId(ins.id);
                      setIsExecuteStrategyModalOpen(true);
                    }}
                    className={`px-3.5 py-2 rounded-lg text-xs font-mono font-bold transition-all ${
                      isOpp
                        ? 'bg-[#D4AF37] text-[#0A0A0A] hover:bg-[#F5E6AD] shadow-sm'
                        : 'bg-[#181818] text-[#F5F5F5] hover:bg-[#222222] border border-[#2A2A2A]'
                    }`}
                  >
                    {ins.actionText}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Market Scenarios & Probabilistic Engine */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-xl">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="font-serif text-lg font-bold text-[#F5F5F5]">Market Scenarios</h3>
              <p className="text-xs text-[#A3A3A3] mt-0.5">Probabilistic macroeconomic stress test</p>
            </div>
            <span className="material-symbols-outlined text-[#D4AF37] text-[20px]">equalizer</span>
          </div>

          <div className="space-y-3">
            {scenarios.map(sc => (
              <div
                key={sc.id}
                className="p-4 rounded-lg bg-[#161616] border border-[#242424] hover:border-[#383838] transition-colors space-y-2"
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="font-sans font-semibold text-xs text-[#F5F5F5]">{sc.title}</span>
                    <span className="text-[10px] font-mono bg-[#222222] px-1.5 py-0.5 rounded text-[#A3A3A3]">
                      {sc.probability}% Prob
                    </span>
                  </div>
                  <span
                    className={`text-xs font-mono font-bold ${
                      sc.impactType === 'POSITIVE' ? 'text-[#10B981]' : 'text-[#EF4444]'
                    }`}
                  >
                    {sc.estimatedImpact > 0 ? '+' : ''}{sc.estimatedImpact}% Impact
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#1F1F1F] overflow-hidden">
                  <div
                    style={{ width: `${sc.probability}%` }}
                    className={`h-full rounded-full ${
                      sc.impactType === 'POSITIVE' ? 'bg-[#10B981]' : 'bg-[#EF4444]'
                    }`}
                  ></div>
                </div>
                <p className="text-[11px] text-[#737373] font-sans">{sc.keyDriver}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Financial Memory Log */}
        <div className="glass-panel p-6 rounded-xl flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#F5F5F5]">Financial Memory</h3>
                <p className="text-xs text-[#A3A3A3] mt-0.5">Immutable audit log of autonomous decisions</p>
              </div>
              <span className="material-symbols-outlined text-[#10B981] text-[20px]">history_edu</span>
            </div>

            <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#222222]">
              {memory.map(item => (
                <div key={item.id} className="relative group">
                  <span className="absolute -left-6 top-1 w-2.5 h-2.5 rounded-full bg-[#D4AF37] border-2 border-[#0A0A0A] group-hover:scale-125 transition-transform"></span>
                  <div className="text-[10px] font-mono text-[#D4AF37] font-bold uppercase tracking-wider">
                    {item.timestamp}
                  </div>
                  <h5 className="font-sans font-semibold text-xs text-[#F5F5F5] mt-0.5">
                    {item.title}
                  </h5>
                  <p className="text-[11px] text-[#A3A3A3] mt-0.5 font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-[#1F1F1F] text-[11px] font-mono text-[#737373] flex items-center justify-between">
            <span>Encrypted Sovereign Ledger</span>
            <span className="text-[#10B981]">Synchronized</span>
          </div>
        </div>
      </div>
    </div>
  );
};
