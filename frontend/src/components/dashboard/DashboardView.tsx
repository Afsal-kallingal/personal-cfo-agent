import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api, formatCurrency } from '../../services/apiService';
import { DashboardSummaryData, Transaction, UpcomingCommitment } from '../../types/api';
import { CashFlowChart } from '../charts/CashFlowChart';
import { NetWorthTrendChart } from '../charts/NetWorthTrendChart';

export const DashboardView: React.FC = () => {
  const {
    user,
    currency,
    setActiveTab,
    setIsAddExpenseOpen,
    setIsAddIncomeOpen,
    setIsAddFixedExpenseOpen,
    selectedMonth,
    selectedYear,
    setSelectedMonth,
    setSelectedYear,
  } = useAuth();

  const [summary, setSummary] = useState<DashboardSummaryData | null>(null);
  const [recentTx, setRecentTx] = useState<Transaction[]>([]);
  const [commitments, setCommitments] = useState<UpcomingCommitment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [deletingTxId, setDeletingTxId] = useState<string | null>(null);

  const months = [
    { num: 1, name: 'January' },
    { num: 2, name: 'February' },
    { num: 3, name: 'March' },
    { num: 4, name: 'April' },
    { num: 5, name: 'May' },
    { num: 6, name: 'June' },
    { num: 7, name: 'July' },
    { num: 8, name: 'August' },
    { num: 9, name: 'September' },
    { num: 10, name: 'October' },
    { num: 11, name: 'November' },
    { num: 12, name: 'December' },
  ];

  const loadDashboardData = () => {
    setLoading(true);
    Promise.all([
      api.getDashboardSummary(currency),
      api.getTransactions(),
      api.getUpcomingCommitments(),
    ])
      .then(([sumRes, txRes, comRes]) => {
        setSummary(sumRes?.data || null);
        setRecentTx(Array.isArray(txRes?.data) ? txRes.data.slice(0, 10) : []);
        setCommitments(Array.isArray(comRes?.data) ? comRes.data.slice(0, 3) : []);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    loadDashboardData();
  }, [selectedMonth, selectedYear]);

  const handleDeleteTx = async (id: string) => {
    if (!confirm('Are you sure you want to delete this transaction entry?')) return;
    setDeletingTxId(id);
    try {
      await api.deleteTransaction(id);
      loadDashboardData();
    } catch (err: any) {
      alert(err.message || 'Failed to delete transaction');
    } finally {
      setDeletingTxId(null);
    }
  };

  if (loading || !summary) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-[#D4AF37] border-t-transparent animate-spin"></div>
          <span className="text-xs font-mono text-[#A3A3A3] tracking-wider uppercase">
            Loading Executive Finances in INR (₹)...
          </span>
        </div>
      </div>
    );
  }

  const { kpis, topSpendingCategories } = summary;

  return (
    <div className="space-y-6 sm:space-y-8 pb-16">
      {/* Top Welcome & Month Selector Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#A3A3A3] font-semibold">
              Live Executive Command Center
            </span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#F5F5F5]">
            Welcome back, {user.name.split(' ')[0]}
          </h1>
          <p className="text-xs text-[#A3A3A3] mt-0.5">
            Real-time monthly expense management, fixed bills & sovereign cash flow in INR (₹).
          </p>
        </div>

        {/* Month & Year Filter Selector */}
        <div className="flex items-center gap-2 bg-[#121212] p-1.5 rounded-xl border border-[#242424]">
          <select
            value={selectedMonth}
            onChange={e => setSelectedMonth(Number(e.target.value))}
            className="bg-[#181818] border border-[#2B2B2B] text-xs font-mono font-bold text-[#F5F5F5] rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-[#D4AF37]"
          >
            {months.map(m => (
              <option key={m.num} value={m.num}>
                {m.name}
              </option>
            ))}
          </select>

          <select
            value={selectedYear}
            onChange={e => setSelectedYear(Number(e.target.value))}
            className="bg-[#181818] border border-[#2B2B2B] text-xs font-mono font-bold text-[#F5F5F5] rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-[#D4AF37]"
          >
            <option value={2025}>2025</option>
            <option value={2026}>2026</option>
            <option value={2027}>2027</option>
          </select>
        </div>
      </div>

      {/* QUICK ACTION BUTTONS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          onClick={() => setIsAddExpenseOpen(true)}
          className="p-3.5 rounded-xl bg-gradient-to-r from-red-950/40 to-[#141414] border border-red-800/40 hover:border-red-500/80 transition-all flex items-center justify-between group active:scale-98"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-red-500/20 text-[#EF4444] flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">arrow_downward</span>
            </div>
            <div className="text-left">
              <div className="text-xs font-bold text-[#F5F5F5] group-hover:text-red-400 transition-colors">
                Add Expense
              </div>
              <div className="text-[10px] font-mono text-[#737373]">Custom name & category</div>
            </div>
          </div>
          <span className="material-symbols-outlined text-[#737373] group-hover:text-red-400 transition-colors text-[18px]">
            add_circle
          </span>
        </button>

        <button
          onClick={() => setIsAddIncomeOpen(true)}
          className="p-3.5 rounded-xl bg-gradient-to-r from-emerald-950/40 to-[#141414] border border-emerald-800/40 hover:border-emerald-500/80 transition-all flex items-center justify-between group active:scale-98"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-[#10B981] flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">arrow_upward</span>
            </div>
            <div className="text-left">
              <div className="text-xs font-bold text-[#F5F5F5] group-hover:text-emerald-400 transition-colors">
                Add Income
              </div>
              <div className="text-[10px] font-mono text-[#737373]">Salary, draw or consulting</div>
            </div>
          </div>
          <span className="material-symbols-outlined text-[#737373] group-hover:text-emerald-400 transition-colors text-[18px]">
            add_circle
          </span>
        </button>

        <button
          onClick={() => setActiveTab('fixed_expenses')}
          className="p-3.5 rounded-xl bg-gradient-to-r from-amber-950/40 to-[#141414] border border-amber-800/40 hover:border-amber-500/80 transition-all flex items-center justify-between group active:scale-98"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-[#D4AF37] flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">autorenew</span>
            </div>
            <div className="text-left">
              <div className="text-xs font-bold text-[#F5F5F5] group-hover:text-[#D4AF37] transition-colors">
                Fixed Expenses
              </div>
              <div className="text-[10px] font-mono text-[#737373]">Rent, EMI & monthly bills</div>
            </div>
          </div>
          <span className="material-symbols-outlined text-[#737373] group-hover:text-[#D4AF37] transition-colors text-[18px]">
            arrow_forward
          </span>
        </button>
      </div>

      {/* CORE MONTHLY FINANCIAL KPIS IN INR (₹) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 1. This Month Expenses */}
        <div className="glass-panel p-5 rounded-xl border border-[#242424] space-y-1 relative overflow-hidden">
          <div className="flex justify-between items-center text-[10px] font-mono text-[#A3A3A3] uppercase">
            <span>This Month Outflow</span>
            <span className="text-[#EF4444] bg-red-950/40 px-1.5 py-0.5 rounded border border-red-800/40">
              Expenses
            </span>
          </div>
          <div className="font-serif text-2xl sm:text-3xl font-bold text-[#EF4444]">
            {kpis.monthlyBurn.formatted}
          </div>
          <p className="text-[11px] font-mono text-[#737373] pt-1">
            {kpis.monthlyBurn.subtitle || 'All logged expenses'}
          </p>
        </div>

        {/* 2. This Month Income */}
        <div className="glass-panel p-5 rounded-xl border border-[#242424] space-y-1 relative overflow-hidden">
          <div className="flex justify-between items-center text-[10px] font-mono text-[#A3A3A3] uppercase">
            <span>This Month Inflow</span>
            <span className="text-[#10B981] bg-emerald-950/40 px-1.5 py-0.5 rounded border border-emerald-800/40">
              Income
            </span>
          </div>
          <div className="font-serif text-2xl sm:text-3xl font-bold text-[#10B981]">
            {kpis.monthlyRevenue.formatted}
          </div>
          <p className="text-[11px] font-mono text-[#737373] pt-1">
            {kpis.monthlyRevenue.periodLabel}
          </p>
        </div>

        {/* 3. Net Monthly Savings */}
        <div className="glass-panel p-5 rounded-xl border border-[#242424] space-y-1 relative overflow-hidden">
          <div className="flex justify-between items-center text-[10px] font-mono text-[#A3A3A3] uppercase">
            <span>Net Monthly Savings</span>
            <span className="text-[#D4AF37] bg-amber-950/40 px-1.5 py-0.5 rounded border border-amber-800/40">
              {kpis.savingsRate.formatted} Rate
            </span>
          </div>
          <div className="font-serif text-2xl sm:text-3xl font-bold text-[#F5F5F5]">
            {kpis.netProfit.formatted}
          </div>
          <p className="text-[11px] font-mono text-[#737373] pt-1">
            Inflow minus Outflow
          </p>
        </div>

        {/* 4. Bank Liquidity */}
        <div className="glass-panel p-5 rounded-xl border border-[#242424] space-y-1 relative overflow-hidden">
          <div className="flex justify-between items-center text-[10px] font-mono text-[#A3A3A3] uppercase">
            <span>Bank Liquidity</span>
            <span className="text-[#3B82F6] bg-blue-950/40 px-1.5 py-0.5 rounded border border-blue-800/40">
              Liquid
            </span>
          </div>
          <div className="font-serif text-2xl sm:text-3xl font-bold text-[#3B82F6]">
            {kpis.cashPosition.formatted}
          </div>
          <p className="text-[11px] font-mono text-[#737373] pt-1">
            Total verified accounts balance
          </p>
        </div>
      </div>

      {/* CHARTS & SPENDING BREAKDOWN ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cash Flow Chart */}
        <div className="lg:col-span-2">
          <CashFlowChart currency={currency} />
        </div>

        {/* Expense Category Breakdown */}
        <div className="glass-panel p-5 sm:p-6 rounded-xl flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-serif text-base sm:text-lg font-bold text-[#F5F5F5]">
                  Expense Breakdown
                </h3>
                <p className="text-[11px] text-[#A3A3A3] mt-0.5">Distribution by category</p>
              </div>
              <button
                onClick={() => setActiveTab('money')}
                className="text-[10px] font-mono text-[#D4AF37] hover:underline"
              >
                View Ledger
              </button>
            </div>

            <div className="space-y-3 pt-2">
              {topSpendingCategories.map(cat => (
                <div key={cat.id} className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-[#F5F5F5]">{cat.category}</span>
                    <span className="text-[#A3A3A3]">
                      {formatCurrency(cat.amount, currency)} ({cat.percentage}%)
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-[#1C1C1C] rounded-full overflow-hidden">
                    <div
                      style={{ width: `${cat.percentage}%`, backgroundColor: cat.color }}
                      className="h-full rounded-full"
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-[#1F1F1F] flex items-center justify-between text-[10px] font-mono text-[#737373]">
            <span>Currency Standard</span>
            <span className="text-[#10B981] font-bold">INR (₹)</span>
          </div>
        </div>
      </div>

      {/* AI CFO STRATEGIC RECOMMENDATIONS & INSIGHTS (INR ₹) */}
      <div className="glass-panel p-5 sm:p-6 rounded-xl border border-[#2D2D2D] bg-gradient-to-r from-[#141414] via-[#121212] to-[#161410] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#222222] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37]">
              <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-[#F5F5F5]">
                AI CFO Recommendations & Advisory
              </h3>
              <p className="text-[10px] font-mono text-[#A3A3A3]">
                Autonomous optimization models based on August cash flow in INR (₹)
              </p>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('ai_chat')}
            className="px-3 py-1.5 rounded-lg bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-mono font-bold flex items-center gap-1.5 transition-colors self-start sm:self-auto"
          >
            <span>Open AI CFO Chat</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {/* Card 1 */}
          <div className="p-4 rounded-xl bg-[#161616] border border-[#262626] hover:border-[#D4AF37]/40 transition-all flex flex-col justify-between space-y-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-800/40 uppercase">
                  Tax Optimization
                </span>
                <span className="text-[10px] font-mono text-[#737373]">Sec 10(13A)</span>
              </div>
              <h4 className="text-xs font-bold text-[#F5F5F5]">HRA Rent Exemption Claim</h4>
              <p className="text-[11px] text-[#A3A3A3] leading-relaxed">
                With ₹45,000 monthly rent, structuring landlord PAN receipts claims ~₹3.84L annual deduction, saving ~₹1.15L in tax.
              </p>
            </div>
            <button
              onClick={() => setActiveTab('ai_chat')}
              className="text-left text-xs font-mono font-bold text-[#D4AF37] hover:underline flex items-center gap-1"
            >
              <span>Consult AI CFO</span>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            </button>
          </div>

          {/* Card 2 */}
          <div className="p-4 rounded-xl bg-[#161616] border border-[#262626] hover:border-[#D4AF37]/40 transition-all flex flex-col justify-between space-y-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-blue-950/60 text-blue-400 border border-blue-800/40 uppercase">
                  Yield Upgrade
                </span>
                <span className="text-[10px] font-mono text-[#737373]">Arbitrage 7.2%</span>
              </div>
              <h4 className="text-xs font-bold text-[#F5F5F5]">Idle Liquidity Deployment</h4>
              <p className="text-[11px] text-[#A3A3A3] leading-relaxed">
                You hold ₹12.5L in low-yield savings. Moving ₹3.5L to Arbitrage/Liquid funds generates ~+₹25,200 annual yield risk-free.
              </p>
            </div>
            <button
              onClick={() => setActiveTab('ai_chat')}
              className="text-left text-xs font-mono font-bold text-[#D4AF37] hover:underline flex items-center gap-1"
            >
              <span>Simulate Strategy</span>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            </button>
          </div>

          {/* Card 3 */}
          <div className="p-4 rounded-xl bg-[#161616] border border-[#262626] hover:border-[#D4AF37]/40 transition-all flex flex-col justify-between space-y-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-amber-950/60 text-amber-400 border border-amber-800/40 uppercase">
                  Fixed Commitments
                </span>
                <span className="text-[10px] font-mono text-[#737373]">₹1,00,700/mo</span>
              </div>
              <h4 className="text-xs font-bold text-[#F5F5F5]">Monthly Baseline Run Rate</h4>
              <p className="text-[11px] text-[#A3A3A3] leading-relaxed">
                Rent (₹45k), Car EMI (₹28.5k), Staff (₹18k), and Utilities are scheduled. Current cash buffer covers 4.8 months of fixed burn.
              </p>
            </div>
            <button
              onClick={() => setActiveTab('fixed_expenses')}
              className="text-left text-xs font-mono font-bold text-[#D4AF37] hover:underline flex items-center gap-1"
            >
              <span>Manage Fixed Bills</span>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {/* THIS MONTH'S LIVE LEDGER & TRANSACTIONS */}
      <div className="glass-panel rounded-xl border border-[#242424] overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-[#1F1F1F] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-serif text-base sm:text-lg font-bold text-[#F5F5F5]">
              Recent Financial Activity
            </h3>
            <p className="text-[11px] text-[#A3A3A3]">
              Recorded expenses, salary deposits, and transfer entries
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsAddExpenseOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-red-950/60 text-red-400 border border-red-800/40 text-xs font-mono font-bold hover:bg-red-900/60 transition-colors"
            >
              + Expense
            </button>
            <button
              onClick={() => setIsAddIncomeOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-emerald-950/60 text-emerald-400 border border-emerald-800/40 text-xs font-mono font-bold hover:bg-emerald-900/60 transition-colors"
            >
              + Income
            </button>
          </div>
        </div>

        {recentTx.length === 0 ? (
          <div className="py-12 text-center text-xs font-mono text-[#737373]">
            No transactions recorded yet. Click '+ Expense' to add your first entry.
          </div>
        ) : (
          <div className="divide-y divide-[#1A1A1A]">
            {recentTx.map(tx => {
              const isOutflow = tx.type === 'OUTFLOW' || tx.amount < 0;
              return (
                <div
                  key={tx.id}
                  className="p-3.5 sm:p-4 hover:bg-[#141414] transition-colors flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 truncate">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        isOutflow
                          ? 'bg-red-500/10 text-[#EF4444] border border-red-500/30'
                          : 'bg-emerald-500/10 text-[#10B981] border border-emerald-500/30'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {isOutflow ? 'arrow_downward' : 'arrow_upward'}
                      </span>
                    </div>

                    <div className="truncate">
                      <div className="text-xs font-bold text-[#F5F5F5] truncate">{tx.title}</div>
                      <div className="text-[10px] font-mono text-[#737373] flex items-center gap-2 truncate">
                        <span className="text-[#D4AF37]">{tx.category}</span>
                        <span>•</span>
                        <span>{tx.account}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="text-right">
                      <div
                        className={`text-xs sm:text-sm font-mono font-bold ${
                          isOutflow ? 'text-[#EF4444]' : 'text-[#10B981]'
                        }`}
                      >
                        {isOutflow ? '-' : '+'}
                        {formatCurrency(Math.abs(tx.amount), currency)}
                      </div>
                      <span className="text-[9px] font-mono text-[#737373]">{tx.timestamp}</span>
                    </div>

                    <button
                      onClick={() => handleDeleteTx(tx.id)}
                      disabled={deletingTxId === tx.id}
                      className="text-[#525252] hover:text-red-400 p-1 rounded transition-colors"
                      title="Delete entry"
                    >
                      <span className="material-symbols-outlined text-[16px]">delete</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
