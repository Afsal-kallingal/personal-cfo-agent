import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api, formatCurrency } from '../../services/apiService';
import { DashboardSummaryData, Transaction, UpcomingCommitment } from '../../types/api';
import { MetricCard } from '../common/MetricCard';
import { CashFlowChart } from '../charts/CashFlowChart';
import { NetWorthTrendChart } from '../charts/NetWorthTrendChart';
import { AssetAllocationDonut } from '../charts/AssetAllocationDonut';

export const DashboardView: React.FC = () => {
  const { user, currency, setActiveTab, setIsNewTxModalOpen, setIsExecuteStrategyModalOpen, setSelectedStrategyId } = useAuth();
  const [summary, setSummary] = useState<DashboardSummaryData | null>(null);
  const [recentTx, setRecentTx] = useState<Transaction[]>([]);
  const [commitments, setCommitments] = useState<UpcomingCommitment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      api.getDashboardSummary(currency),
      api.getTransactions(),
      api.getUpcomingCommitments()
    ]).then(([sumRes, txRes, comRes]) => {
      setSummary(sumRes.data);
      setRecentTx(txRes.data.slice(0, 5));
      setCommitments(comRes.data.slice(0, 3));
      setLoading(false);
    });
  }, [currency]);

  if (loading || !summary) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-[#f2ca50] border-t-transparent animate-spin"></div>
          <span className="text-xs font-mono text-[#d0c5af]/70 tracking-wider uppercase">
            Synthesizing Portfolio Analytics...
          </span>
        </div>
      </div>
    );
  }

  const { kpis, assetAllocation, topSpendingCategories, highlightedAiInsight } = summary;
  const isINR = currency === 'INR';

  return (
    <div className="space-y-8 pb-16">
      {/* Top Welcome & Quick Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#A3A3A3] font-semibold">
              Executive Command Center
            </span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#F5F5F5]">
            Welcome back, <span className="text-[#D4AF37]">{user.name.split(' ')[0]}</span>
          </h1>
          <p className="text-xs text-[#A3A3A3] mt-0.5">
            Portfolio liquidity and sovereign assets are operating within optimal target bands.
          </p>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
          <button
            onClick={() => setActiveTab('intelligence')}
            className="flex-1 sm:flex-initial px-3.5 py-2 rounded-lg bg-[#141414] hover:bg-[#1A1A1A] border border-[#262626] text-xs font-medium text-[#F5F5F5] transition-colors flex items-center justify-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px] text-[#D4AF37]">psychology</span>
            Forecast Model
          </button>
          <button
            onClick={() => setIsNewTxModalOpen(true)}
            className="flex-1 sm:flex-initial px-4 py-2 rounded-lg bg-[#D4AF37] text-[#0A0A0A] font-semibold text-xs tracking-wider uppercase hover:bg-[#F5E6AD] transition-all flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(212,175,55,0.2)] active:scale-98"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            Log Entry
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {isINR ? (
          <>
            <MetricCard
              id="kpi-net-worth"
              title="Net Worth"
              value={kpis.netWorth.formatted}
              changePct={kpis.netWorth.changePct}
              periodLabel={kpis.netWorth.periodLabel}
              status={kpis.netWorth.status}
              icon="account_balance_wallet"
            />
            <MetricCard
              id="kpi-monthly-income"
              title="Monthly Income"
              value={kpis.monthlyRevenue.formatted}
              changePct={kpis.monthlyRevenue.changePct}
              periodLabel={kpis.monthlyRevenue.periodLabel}
              status={kpis.monthlyRevenue.status}
              icon="trending_up"
            />
            <MetricCard
              id="kpi-monthly-expenses"
              title="Monthly Expenses"
              value={kpis.monthlyBurn.formatted}
              subtitle={kpis.monthlyBurn.subtitle}
              status={kpis.monthlyBurn.status}
              icon="shopping_bag"
            />
            <MetricCard
              id="kpi-savings-rate"
              title="Savings Rate"
              value={kpis.savingsRate.formatted}
              subtitle="Healthy trajectory"
              status={kpis.savingsRate.status}
              icon="savings"
            />
          </>
        ) : (
          <>
            <MetricCard
              id="kpi-total-assets"
              title="Total Assets"
              value={kpis.totalAssets.formatted}
              changePct={kpis.totalAssets.changePct}
              periodLabel={kpis.totalAssets.periodLabel}
              status={kpis.totalAssets.status}
              icon="account_balance"
            />
            <MetricCard
              id="kpi-cash-position"
              title="Cash Position"
              value={kpis.cashPosition.formatted}
              subtitle={kpis.cashPosition.subtitle}
              status={kpis.cashPosition.status}
              icon="payments"
            />
            <MetricCard
              id="kpi-monthly-revenue"
              title="Monthly Revenue"
              value={kpis.monthlyRevenue.formatted}
              changePct={kpis.monthlyRevenue.changePct}
              periodLabel={kpis.monthlyRevenue.periodLabel}
              status={kpis.monthlyRevenue.status}
              icon="trending_up"
            />
            <MetricCard
              id="kpi-net-profit"
              title="Net Profit"
              value={kpis.netProfit.formatted}
              changePct={kpis.netProfit.marginPct}
              periodLabel={kpis.netProfit.periodLabel}
              status={kpis.netProfit.status}
              icon="bar_chart"
            />
          </>
        )}
      </div>

      {/* Highlighted AI Strategic Insight Card */}
      <div className="p-4 sm:p-6 rounded-xl bg-[#141414] border border-[#D4AF37]/35 shadow-lg relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:gap-5">
        <div className="flex items-start gap-3 sm:gap-4">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center shrink-0 text-[#D4AF37]">
            <span className="material-symbols-outlined text-[20px] sm:text-[22px]">psychology</span>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37] font-bold">
                {highlightedAiInsight.title}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
              <span className="text-[10px] font-mono text-[#737373]">High Priority</span>
            </div>
            <p className="text-xs sm:text-sm text-[#F5F5F5] leading-relaxed max-w-3xl">
              {highlightedAiInsight.content}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto self-stretch sm:self-center">
          <button
            onClick={() => {
              setSelectedStrategyId('ins_strat_01');
              setIsExecuteStrategyModalOpen(true);
            }}
            className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-[#D4AF37] text-[#0A0A0A] text-xs font-bold tracking-wider uppercase hover:bg-[#F5E6AD] transition-all flex items-center justify-center gap-1.5 shadow-[0_0_12px_rgba(212,175,55,0.25)] active:scale-95"
          >
            {highlightedAiInsight.actionLabel}
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </div>
      </div>

      {/* Main Charts & Allocation Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cash Flow */}
        <div className="min-h-[300px] sm:min-h-[340px]">
          <CashFlowChart currency={currency} />
        </div>

        {/* Asset Allocation */}
        <div className="min-h-[300px] sm:min-h-[340px]">
          <AssetAllocationDonut
            categories={assetAllocation.categories}
            totalValuation={assetAllocation.totalValuation}
            currency={currency}
          />
        </div>
      </div>

      {/* Secondary Row: Net Worth Trend + Spending & Commitments */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Net Worth Trend Curve */}
        <div className="lg:col-span-2 min-h-[300px] sm:min-h-[340px]">
          <NetWorthTrendChart currency={currency} />
        </div>

        {/* Top Spending Categories Progress Bars */}
        <div className="glass-panel p-4 sm:p-6 rounded-xl flex flex-col justify-between min-h-[280px] sm:min-h-[340px]">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#F5F5F5]">Top Spending</h3>
              <span className="text-[11px] sm:text-xs font-mono text-[#A3A3A3]">This Month</span>
            </div>

            <div className="space-y-3.5 sm:space-y-4">
              {topSpendingCategories.map(cat => (
                <div key={cat.id} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-[#F5F5F5] font-sans font-medium">{cat.category}</span>
                    <span className="text-[#A3A3A3]">
                      {formatCurrency(cat.amount, currency)} ({cat.percentage}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#1F1F1F] overflow-hidden">
                    <div
                      style={{ width: `${cat.percentage}%`, backgroundColor: cat.color }}
                      className="h-full rounded-full transition-all duration-500"
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#1F1F1F] flex items-center justify-between text-[11px] sm:text-xs font-mono">
            <span className="text-[#737373]">Master Cap Trajectory</span>
            <span className="text-[#10B981] font-bold">Within Limit (68%)</span>
          </div>
        </div>
      </div>

      {/* Recent Ledger Entries & Commitments */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Transactions Table */}
        <div className="lg:col-span-2 glass-panel p-4 sm:p-6 rounded-xl">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#F5F5F5]">Recent Ledger</h3>
              <p className="text-[11px] sm:text-xs text-[#A3A3A3] mt-0.5">High-Value Executions & Inflows</p>
            </div>
            <button
              onClick={() => setActiveTab('money')}
              className="text-xs font-mono text-[#D4AF37] hover:text-[#F5E6AD] transition-colors flex items-center gap-1"
            >
              View All
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            </button>
          </div>

          <div className="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
            <table className="w-full text-left text-xs font-mono min-w-[480px]">
              <thead>
                <tr className="border-b border-[#1F1F1F] text-[#737373] uppercase tracking-wider">
                  <th className="pb-3 font-semibold">Transaction</th>
                  <th className="pb-3 font-semibold">Account</th>
                  <th className="pb-3 font-semibold">Time</th>
                  <th className="pb-3 font-semibold text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A1A1A]">
                {recentTx.map(tx => (
                  <tr key={tx.id} className="hover:bg-[#161616] transition-colors group">
                    <td className="py-3 flex items-center gap-2.5 sm:gap-3">
                      <span className="w-7 h-7 rounded-lg bg-[#181818] border border-[#242424] flex items-center justify-center text-[#D4AF37] text-[15px] material-symbols-outlined shrink-0">
                        {tx.icon}
                      </span>
                      <div className="min-w-0">
                        <div className="font-sans font-medium text-[#F5F5F5] group-hover:text-[#D4AF37] transition-colors truncate">
                          {tx.title}
                        </div>
                        <span className="text-[10px] text-[#737373]">{tx.category}</span>
                      </div>
                    </td>
                    <td className="py-3 text-[#A3A3A3] font-sans text-xs">{tx.account}</td>
                    <td className="py-3 text-[#737373] whitespace-nowrap">{tx.timestamp}</td>
                    <td className="py-3 text-right whitespace-nowrap">
                      <span
                        className={`font-bold ${
                          tx.type === 'INFLOW'
                            ? 'text-[#10B981]'
                            : tx.type === 'OUTFLOW'
                            ? 'text-[#EF4444]'
                            : 'text-[#A3A3A3]'
                        }`}
                      >
                        {tx.type === 'INFLOW' ? '+' : ''}
                        {formatCurrency(tx.amount, currency)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Upcoming Commitments Panel */}
        <div className="glass-panel p-4 sm:p-6 rounded-xl flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#F5F5F5]">Commitments</h3>
              <span className="text-[11px] sm:text-xs font-mono text-[#A3A3A3]">Scheduled</span>
            </div>

            <div className="space-y-2.5 sm:space-y-3">
              {commitments.map(com => (
                <div
                  key={com.id}
                  className="p-3 rounded-lg bg-[#161616] border border-[#242424] hover:border-[#383838] transition-all flex items-center justify-between"
                >
                  <div className="min-w-0 pr-2">
                    <div className="flex items-center gap-1.5 sm:gap-2">
                      <span className="font-sans font-medium text-xs text-[#F5F5F5] truncate">
                        {com.title}
                      </span>
                      {com.isUrgent && (
                        <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-[#EF4444]/20 text-[#EF4444] border border-[#EF4444]/30 shrink-0">
                          URGENT
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-[#737373] mt-0.5 truncate">{com.entity}</div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-mono font-bold text-xs text-[#F5F5F5]">
                      {formatCurrency(com.amount, currency)}
                    </div>
                    <div className="text-[10px] font-mono text-[#D4AF37] mt-0.5">{com.dueLabel}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => setActiveTab('planning')}
            className="w-full mt-4 py-2.5 rounded-lg bg-[#161616] hover:bg-[#1F1F1F] border border-[#262626] text-xs font-mono text-[#F5F5F5] transition-colors flex items-center justify-center gap-1 active:scale-98"
          >
            <span>Manage All Commitments</span>
            <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};
