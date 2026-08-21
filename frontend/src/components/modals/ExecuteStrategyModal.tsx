import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/apiService';

export const ExecuteStrategyModal: React.FC = () => {
  const { isExecuteStrategyModalOpen, setIsExecuteStrategyModalOpen, selectedStrategyId, setActiveTab } = useAuth();
  const [executing, setExecuting] = useState(false);
  const [completed, setCompleted] = useState(false);

  if (!isExecuteStrategyModalOpen) return null;

  const handleExecute = async () => {
    setExecuting(true);
    await api.executeStrategy(selectedStrategyId || 'ins_strat_01');
    setExecuting(false);
    setCompleted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel w-full max-w-lg rounded-xl p-6 sm:p-8 border border-[#2A2A2A] shadow-2xl relative space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start pb-4 border-b border-[#1F1F1F]">
          <div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#D4AF37] text-[20px]">psychology</span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37] font-bold">
                Algorithmic Execution Protocol
              </span>
            </div>
            <h3 className="font-serif text-xl font-bold text-[#F5F5F5] mt-1">
              Confirm Portfolio Rebalance
            </h3>
          </div>
          <button
            onClick={() => {
              setIsExecuteStrategyModalOpen(false);
              setCompleted(false);
            }}
            className="text-[#737373] hover:text-[#F5F5F5] p-1.5 rounded-lg hover:bg-[#1C1C1C]"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {!completed ? (
          <>
            {/* Strategy Details */}
            <div className="p-4 rounded-lg bg-[#141414] border border-[#242424] space-y-3">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-[#A3A3A3]">Target Shift:</span>
                <span className="text-[#10B981] font-bold">2.4% ($1,027,200)</span>
              </div>
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-[#A3A3A3]">From Origin:</span>
                <span className="text-[#F5F5F5]">Short-Term Municipal Bonds</span>
              </div>
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-[#A3A3A3]">Into Destination:</span>
                <span className="text-[#D4AF37]">Global Semiconductor Index</span>
              </div>
              <div className="flex justify-between items-center text-xs font-mono pt-2 border-t border-[#1F1F1F]">
                <span className="text-[#A3A3A3]">Projected Annual Alpha:</span>
                <span className="text-[#10B981] font-bold">+$1.2M / yr</span>
              </div>
            </div>

            <p className="text-xs text-[#A3A3A3] font-sans leading-relaxed">
              Upon confirmation, the transaction is cryptographically signed and an audit log event is recorded in your sovereign Financial Memory.
            </p>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsExecuteStrategyModalOpen(false)}
                className="px-4 py-2 rounded-lg text-xs font-mono text-[#A3A3A3] hover:text-[#F5F5F5]"
              >
                Cancel
              </button>
              <button
                onClick={handleExecute}
                disabled={executing}
                className="px-5 py-2.5 rounded-lg bg-[#D4AF37] text-[#0A0A0A] font-bold text-xs uppercase tracking-wider hover:bg-[#F5E6AD] transition-all shadow-[0_0_15px_rgba(212,175,55,0.25)] flex items-center gap-2"
              >
                {executing ? (
                  <>
                    <span className="material-symbols-outlined animate-spin text-[16px]">sync</span>
                    Signing Order...
                  </>
                ) : (
                  'Authorize & Execute'
                )}
              </button>
            </div>
          </>
        ) : (
          <div className="text-center py-4 space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#10B981]/20 border border-[#10B981]/40 text-[#10B981] flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-[28px]">check</span>
            </div>
            <h4 className="font-serif text-lg font-bold text-[#F5F5F5]">Execution Successful</h4>
            <p className="text-xs text-[#A3A3A3] max-w-sm mx-auto">
              Strategy executed. Your asset weights have been updated and an entry was added to the Financial Memory timeline.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  setIsExecuteStrategyModalOpen(false);
                  setCompleted(false);
                  setActiveTab('intelligence');
                }}
                className="px-5 py-2 rounded-lg bg-[#D4AF37] text-[#0A0A0A] font-bold text-xs uppercase tracking-wider hover:bg-[#F5E6AD] transition-all"
              >
                View Financial Memory
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
