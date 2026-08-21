import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api, formatCurrency } from '../../services/apiService';
import { Transaction } from '../../types/api';

export const MoneyTransactionsView: React.FC = () => {
  const { currency, setIsAddExpenseOpen, setIsAddIncomeOpen } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filter, setFilter] = useState<string>('ALL');
  const [search, setSearch] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadData = () => {
    setLoading(true);
    api.getTransactions(search, filter)
      .then(res => {
        setTransactions(Array.isArray(res?.data) ? res.data : []);
        setLoading(false);
      })
      .catch(() => {
        setTransactions([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadData();
  }, [filter, search]);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this ledger entry?')) return;
    setDeletingId(id);
    try {
      await api.deleteTransaction(id);
      loadData();
    } catch (err: any) {
      alert(err.message || 'Failed to delete transaction');
    } finally {
      setDeletingId(null);
    }
  };

  const categories = [
    'ALL',
    'HOUSING',
    'TRANSPORT',
    'GROCERIES',
    'UTILITIES',
    'DINING',
    'STAFF',
    'SALARY',
    'CONSULTING',
    'INSURANCE',
  ];

  const txList = Array.isArray(transactions) ? transactions : [];
  const totalInflow = txList.filter(t => t.type === 'INFLOW' || t.amount > 0).reduce((acc, t) => acc + Math.abs(t.amount), 0);
  const totalOutflow = txList.filter(t => t.type === 'OUTFLOW' || t.amount < 0).reduce((acc, t) => acc + Math.abs(t.amount), 0);

  const exportCSV = () => {
    const headers = 'ID,Title,Category,Account,Amount,Currency,Type,Status,Date\n';
    const rows = txList
      .map(
        t =>
          `"${t.id}","${t.title}","${t.category}","${t.account}",${t.amount},"${t.currency}","${t.type}","${t.status}","${t.rawDate}"`
      )
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kratos_ledger_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6 sm:space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="material-symbols-outlined text-[#D4AF37] text-[18px]">receipt_long</span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#A3A3A3] font-semibold">
              General Financial Ledger
            </span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#F5F5F5]">
            Expenses & Income Ledger
          </h1>
          <p className="text-xs text-[#A3A3A3] mt-0.5">
            Complete transaction record, custom expenses, business draws, and payment accounts.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsAddExpenseOpen(true)}
            className="px-3.5 py-2 rounded-lg bg-red-950/60 text-red-400 border border-red-800/40 text-xs font-mono font-bold hover:bg-red-900/60 transition-all flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>Add Expense</span>
          </button>
          <button
            onClick={() => setIsAddIncomeOpen(true)}
            className="px-3.5 py-2 rounded-lg bg-emerald-950/60 text-emerald-400 border border-emerald-800/40 text-xs font-mono font-bold hover:bg-emerald-900/60 transition-all flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>Add Income</span>
          </button>
          <button
            onClick={exportCSV}
            className="px-3.5 py-2 rounded-lg bg-[#141414] border border-[#282828] text-xs font-mono text-[#A3A3A3] hover:text-[#F5F5F5] transition-all flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            <span>CSV</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-panel p-5 rounded-xl border border-[#242424] space-y-1">
          <span className="text-[10px] font-mono text-[#A3A3A3] uppercase">
            Total Inflow Recorded
          </span>
          <div className="font-serif text-2xl font-bold text-[#10B981]">
            +{formatCurrency(totalInflow, currency)}
          </div>
          <span className="text-[10px] font-mono text-[#737373]">Income, draw & dividends</span>
        </div>

        <div className="glass-panel p-5 rounded-xl border border-[#242424] space-y-1">
          <span className="text-[10px] font-mono text-[#A3A3A3] uppercase">
            Total Outflow Recorded
          </span>
          <div className="font-serif text-2xl font-bold text-[#EF4444]">
            -{formatCurrency(totalOutflow, currency)}
          </div>
          <span className="text-[10px] font-mono text-[#737373]">Expenses, bills & EMIs</span>
        </div>

        <div className="glass-panel p-5 rounded-xl border border-[#242424] space-y-1">
          <span className="text-[10px] font-mono text-[#A3A3A3] uppercase">
            Net Ledger Position
          </span>
          <div className={`font-serif text-2xl font-bold ${totalInflow - totalOutflow >= 0 ? 'text-[#F5F5F5]' : 'text-[#EF4444]'}`}>
            {totalInflow - totalOutflow >= 0 ? '+' : ''}
            {formatCurrency(totalInflow - totalOutflow, currency)}
          </div>
          <span className="text-[10px] font-mono text-[#737373]">Current period net surplus</span>
        </div>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#737373] text-[18px]">
            search
          </span>
          <input
            type="text"
            placeholder="Search descriptions, merchants..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-[#121212] border border-[#262626] focus:border-[#D4AF37] rounded-lg pl-9 pr-3.5 py-2 text-xs text-[#F5F5F5] focus:outline-none"
          />
        </div>

        <div className="flex gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all flex-shrink-0 ${
                filter === cat
                  ? 'bg-[#D4AF37] text-black font-bold'
                  : 'bg-[#141414] border border-[#262626] text-[#737373] hover:text-[#F5F5F5]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Transactions Table */}
      <div className="glass-panel rounded-xl border border-[#242424] overflow-hidden">
        {loading ? (
          <div className="py-16 text-center text-xs font-mono text-[#737373]">
            Loading ledger records...
          </div>
        ) : txList.length === 0 ? (
          <div className="py-16 text-center space-y-3">
            <span className="material-symbols-outlined text-[36px] text-[#737373]">
              receipt_long
            </span>
            <p className="text-xs text-[#A3A3A3]">No transactions found matching criteria.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-[#121212] border-b border-[#242424] text-[#737373] uppercase text-[10px]">
                <tr>
                  <th className="p-3.5 sm:p-4">Description</th>
                  <th className="p-3.5 sm:p-4">Category</th>
                  <th className="p-3.5 sm:p-4">Account</th>
                  <th className="p-3.5 sm:p-4">Date</th>
                  <th className="p-3.5 sm:p-4 text-right">Amount (INR ₹)</th>
                  <th className="p-3.5 sm:p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A1A1A]">
                {txList.map(tx => {
                  const isOutflow = tx.type === 'OUTFLOW' || tx.amount < 0;
                  return (
                    <tr key={tx.id} className="hover:bg-[#141414] transition-colors">
                      <td className="p-3.5 sm:p-4">
                        <div className="font-bold text-[#F5F5F5]">{tx.title}</div>
                      </td>
                      <td className="p-3.5 sm:p-4">
                        <span className="px-2 py-0.5 rounded bg-[#1E1E1E] border border-[#2D2D2D] text-[10px] text-[#D4AF37]">
                          {tx.category}
                        </span>
                      </td>
                      <td className="p-3.5 sm:p-4 text-[#A3A3A3]">{tx.account}</td>
                      <td className="p-3.5 sm:p-4 text-[#737373]">{tx.timestamp}</td>
                      <td
                        className={`p-3.5 sm:p-4 text-right font-bold ${
                          isOutflow ? 'text-[#EF4444]' : 'text-[#10B981]'
                        }`}
                      >
                        {isOutflow ? '-' : '+'}
                        {formatCurrency(Math.abs(tx.amount), currency)}
                      </td>
                      <td className="p-3.5 sm:p-4 text-right">
                        <button
                          onClick={() => handleDelete(tx.id)}
                          disabled={deletingId === tx.id}
                          className="text-[#525252] hover:text-red-400 p-1 rounded transition-colors"
                          title="Delete transaction"
                        >
                          <span className="material-symbols-outlined text-[16px]">delete</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
