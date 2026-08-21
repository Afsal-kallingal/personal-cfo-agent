import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api, formatCurrency } from '../../services/apiService';
import { Transaction } from '../../types/api';

export const MoneyTransactionsView: React.FC = () => {
  const { currency, setIsNewTxModalOpen } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filter, setFilter] = useState<string>('ALL');
  const [search, setSearch] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);
    api.getTransactions(search, filter).then(res => {
      setTransactions(res.data);
      setLoading(false);
    });
  }, [filter, search]);

  const categories = ['ALL', 'DIVIDEND', 'REAL_ESTATE', 'INVESTMENT', 'CAPITAL_CALL', 'TRANSPORT'];

  const totalInflow = transactions.filter(t => t.type === 'INFLOW').reduce((acc, t) => acc + t.amount, 0);
  const totalOutflow = transactions.filter(t => t.type === 'OUTFLOW').reduce((acc, t) => acc + Math.abs(t.amount), 0);

  const exportCSV = () => {
    const headers = 'ID,Title,Category,Account,Amount,Currency,Type,Status,Date\n';
    const rows = transactions.map(t => 
      `"${t.id}","${t.title}","${t.category}","${t.account}",${t.amount},"${t.currency}","${t.type}","${t.status}","${t.rawDate}"`
    ).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kratos_transactions_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  return (
    <div className="space-y-5 sm:space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#F5F5F5]">
            Money & Transactions Ledger
          </h1>
          <p className="text-xs text-[#A3A3A3] mt-0.5">
            Audit-ready institutional ledger, capital calls, dividends, and real estate disbursements.
          </p>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
          <button
            onClick={exportCSV}
            className="flex-1 sm:flex-initial px-3.5 py-2 rounded-lg bg-[#161616] hover:bg-[#1F1F1F] border border-[#262626] text-xs font-mono text-[#F5F5F5] transition-colors flex items-center justify-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px] text-[#A3A3A3]">download</span>
            Export CSV
          </button>
          <button
            onClick={() => setIsNewTxModalOpen(true)}
            className="flex-1 sm:flex-initial px-4 py-2 rounded-lg bg-[#D4AF37] text-[#0A0A0A] font-semibold text-xs tracking-wider uppercase hover:bg-[#F5E6AD] transition-all flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(212,175,55,0.2)] active:scale-98"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            New Entry
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="glass-panel p-4 sm:p-5 rounded-xl space-y-1">
          <span className="text-[10px] sm:text-[11px] font-mono text-[#A3A3A3] uppercase">Total Inflows (MTD)</span>
          <div className="font-serif text-lg sm:text-2xl font-bold text-[#10B981] truncate">
            +{formatCurrency(totalInflow, currency)}
          </div>
        </div>

        <div className="glass-panel p-4 sm:p-5 rounded-xl space-y-1">
          <span className="text-[10px] sm:text-[11px] font-mono text-[#A3A3A3] uppercase">Total Outflows (MTD)</span>
          <div className="font-serif text-lg sm:text-2xl font-bold text-[#EF4444] truncate">
            -{formatCurrency(totalOutflow, currency)}
          </div>
        </div>

        <div className="glass-panel p-4 sm:p-5 rounded-xl space-y-1">
          <span className="text-[10px] sm:text-[11px] font-mono text-[#A3A3A3] uppercase">Net Monthly Delta</span>
          <div className={`font-serif text-lg sm:text-2xl font-bold truncate ${totalInflow - totalOutflow >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'}`}>
            {totalInflow - totalOutflow >= 0 ? '+' : '-'}{formatCurrency(Math.abs(totalInflow - totalOutflow), currency)}
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="glass-panel p-3.5 sm:p-4 rounded-xl flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center justify-between">
        <div className="w-full sm:w-80 relative flex items-center bg-[#141414] border border-[#262626] rounded-lg px-3 py-2">
          <span className="material-symbols-outlined text-[18px] text-[#737373] mr-2">search</span>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search counterparty, title, account..."
            className="w-full bg-transparent text-xs text-[#F5F5F5] placeholder-[#525252] focus:outline-none"
          />
        </div>

        <div className="w-full sm:w-auto overflow-x-auto no-scrollbar flex items-center gap-1.5 pb-1 sm:pb-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-[10px] sm:text-[11px] font-mono font-bold px-2.5 sm:px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors shrink-0 ${
                filter === cat
                  ? 'bg-[#D4AF37] text-[#0A0A0A] shadow-sm'
                  : 'bg-[#161616] border border-[#242424] text-[#A3A3A3] hover:text-[#F5F5F5] hover:bg-[#1E1E1E]'
              }`}
            >
              {cat.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Ledger Table */}
      <div className="glass-panel rounded-xl overflow-hidden border border-[#262626]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono min-w-[540px]">
            <thead>
              <tr className="border-b border-[#242424] bg-[#141414] text-[#737373] uppercase tracking-wider">
                <th className="py-3 px-4 sm:px-6 font-semibold">Transaction & Type</th>
                <th className="py-3 px-4 sm:px-6 font-semibold">Account / Custodian</th>
                <th className="py-3 px-4 sm:px-6 font-semibold">Date & Time</th>
                <th className="py-3 px-4 sm:px-6 font-semibold">Status</th>
                <th className="py-3 px-4 sm:px-6 font-semibold text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1A1A1A]">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-[#737373]">
                    <span className="material-symbols-outlined animate-spin text-[20px]">sync</span>
                  </td>
                </tr>
              ) : transactions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-[#737373]">
                    No transactions matching the selected filters.
                  </td>
                </tr>
              ) : (
                transactions.map(tx => (
                  <tr key={tx.id} className="hover:bg-[#161616] transition-colors">
                    <td className="py-3 sm:py-4 px-4 sm:px-6 flex items-center gap-3">
                      <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#181818] border border-[#262626] flex items-center justify-center text-[#D4AF37] text-[16px] sm:text-[18px] material-symbols-outlined shrink-0">
                        {tx.icon}
                      </span>
                      <div className="min-w-0">
                        <div className="font-sans font-semibold text-xs sm:text-sm text-[#F5F5F5] truncate">
                          {tx.title}
                        </div>
                        <span className="text-[9px] sm:text-[10px] font-mono text-[#737373] uppercase">
                          {tx.category}
                        </span>
                      </div>
                    </td>

                    <td className="py-3 sm:py-4 px-4 sm:px-6 font-sans text-xs text-[#A3A3A3]">
                      {tx.account}
                    </td>

                    <td className="py-3 sm:py-4 px-4 sm:px-6 text-[#737373] whitespace-nowrap">
                      {tx.timestamp}
                    </td>

                    <td className="py-3 sm:py-4 px-4 sm:px-6">
                      <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30 uppercase whitespace-nowrap">
                        {tx.status}
                      </span>
                    </td>

                    <td className="py-3 sm:py-4 px-4 sm:px-6 text-right whitespace-nowrap">
                      <span
                        className={`text-xs sm:text-sm font-bold ${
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
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
