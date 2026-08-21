import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/apiService';
import { ChatMessage } from '../../types/api';

export const AICFOView: React.FC = () => {
  const { currency, setIsExecuteStrategyModalOpen, setSelectedStrategyId } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const initialPrompts = [
    currency === 'INR' ? 'Can I spend ₹20,000 this weekend?' : 'Can I allocate $250k to the new PE fund?',
    'Why did my private travel spending increase by 24%?',
    'Analyze my current asset allocation vs yield targets',
    'Forecast 24-month savings rate and capital calls'
  ];

  useEffect(() => {
    // Initial message from AI CFO matching Image 7 & 8
    setMessages([
      {
        id: 'msg_init_01',
        role: 'ASSISTANT',
        headline: 'KRATOS INTELLIGENCE',
        text: `Good morning. I am monitoring your total portfolio (${currency === 'INR' ? '₹12.4Cr' : '$42.8M'}) and real-time cash flow. How can I assist with capital allocation, scenario simulations, or budget optimization today?`,
        timestamp: '09:41 AM',
        breakdownData: [
          { label: 'LIQUIDITY BUFFER', value: 'OPTIMAL', amount: 5200000, type: 'NEUTRAL' },
          { label: 'YIELD CONVICTION', value: '+5.4% BLENDED', amount: 0, type: 'INCREASE' }
        ],
        recommendation: {
          type: 'OPTIMIZATION_READY',
          summary: 'Tax optimization detected on Q3 capital gains. Reallocating $150k could reduce liability by 8%.',
          confirmButtonText: 'REVIEW STRATEGY',
          cancelButtonText: 'DISMISS'
        },
        suggestedFollowUps: [
          'Why did my private travel spending increase by 24%?',
          'Can I spend ₹20,000 this weekend?',
          'Run a macroeconomic inflation scenario'
        ]
      }
    ]);
  }, [currency]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr_${Date.now()}`,
      role: 'USER',
      text: query,
      timestamp: 'Just now'
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    try {
      const res = await api.sendChatMessage(query, currency);
      setTimeout(() => {
        setMessages(prev => [...prev, res.data]);
        setIsTyping(false);
      }, 500);
    } catch {
      setIsTyping(false);
    }
  };

  return (
    <div className="h-[calc(100dvh-11rem)] sm:h-[calc(100dvh-9.5rem)] lg:h-[calc(100vh-8.5rem)] min-h-[460px] flex flex-col lg:flex-row gap-6 pb-2 sm:pb-4">
      {/* Main Chat Container */}
      <div className="flex-1 glass-panel rounded-xl flex flex-col h-full overflow-hidden border border-[#242424]">
        {/* Chat Header */}
        <div className="p-3 sm:p-5 border-b border-[#1F1F1F] flex items-center justify-between bg-[#141414]">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
              <span className="material-symbols-outlined text-[18px] sm:text-[20px]">auto_awesome</span>
            </div>
            <div className="min-w-0 truncate">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <h3 className="font-serif text-xs sm:text-base font-bold text-[#F5F5F5] truncate">
                  Personal CFO — Strategic Intelligence
                </h3>
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#10B981] animate-pulse shrink-0"></span>
              </div>
              <span className="text-[10px] sm:text-[11px] font-mono text-[#737373] truncate block">
                Connected to Sovereign Engine
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              onClick={() => {
                setMessages([]);
                setTimeout(() => {
                  setMessages([
                    {
                      id: `msg_${Date.now()}`,
                      role: 'ASSISTANT',
                      headline: 'SESSION RESET',
                      text: 'Memory state cleared. Ready for your next query.',
                      timestamp: 'Just now'
                    }
                  ]);
                }, 200);
              }}
              className="text-xs font-mono text-[#737373] hover:text-[#F5F5F5] p-1.5 rounded-lg hover:bg-[#1C1C1C] transition-colors"
              title="Reset Conversation"
            >
              <span className="material-symbols-outlined text-[18px]">refresh</span>
            </button>
          </div>
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-3 sm:px-4 py-2 sm:py-2.5 bg-[#121212] border-b border-[#1F1F1F] overflow-x-auto no-scrollbar flex items-center gap-1.5 sm:gap-2">
          <span className="text-[9px] sm:text-[10px] font-mono text-[#737373] uppercase shrink-0">Prompts:</span>
          {initialPrompts.map((p, i) => (
            <button
              key={i}
              onClick={() => handleSend(p)}
              className="text-[10px] sm:text-[11px] font-mono px-2.5 sm:px-3 py-1 rounded-full bg-[#181818] hover:bg-[#222222] border border-[#262626] text-[#A3A3A3] hover:text-[#D4AF37] whitespace-nowrap transition-colors shrink-0"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Message Stream */}
        <div className="flex-1 p-3 sm:p-6 overflow-y-auto space-y-4 sm:space-y-6">
          {messages.map(msg => {
            const isUser = msg.role === 'USER';
            return (
              <div
                key={msg.id}
                className={`flex gap-2.5 sm:gap-3.5 max-w-3xl ${isUser ? 'ml-auto justify-end' : ''}`}
              >
                {!isUser && (
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-[15px] sm:text-[16px]">psychology</span>
                  </div>
                )}

                <div
                  className={`p-3.5 sm:p-5 rounded-xl ${
                    isUser
                      ? 'bg-[#D4AF37] text-[#0A0A0A] font-medium text-xs sm:text-sm max-w-[85%] sm:max-w-lg shadow-md'
                      : 'bg-[#141414] border border-[#242424] text-[#F5F5F5] text-xs sm:text-sm flex-1 space-y-3'
                  }`}
                >
                  {/* Assistant Headline */}
                  {!isUser && msg.headline && (
                    <div className="flex items-center justify-between text-[9px] sm:text-[10px] font-mono text-[#D4AF37] font-bold uppercase tracking-widest pb-1 border-b border-[#1F1F1F]">
                      <span>{msg.headline}</span>
                      <span className="text-[#737373] font-normal">{msg.timestamp}</span>
                    </div>
                  )}

                  <p className="leading-relaxed text-xs sm:text-sm font-sans">{msg.text}</p>

                  {/* Breakdown Data Bento Cards */}
                  {!isUser && msg.breakdownData && msg.breakdownData.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {msg.breakdownData.map((item, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 sm:p-3 rounded-lg bg-[#181818] border border-[#262626] space-y-0.5"
                        >
                          <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-[#737373]">
                            {item.label}
                          </span>
                          <div
                            className={`font-mono text-xs sm:text-sm font-bold ${
                              item.type === 'INCREASE'
                                ? 'text-[#10B981]'
                                : item.type === 'DECREASE'
                                ? 'text-[#EF4444]'
                                : 'text-[#D4AF37]'
                            }`}
                          >
                            {item.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Actionable Recommendation Container */}
                  {!isUser && msg.recommendation && (
                    <div className="p-3 sm:p-3.5 rounded-lg bg-[#D4AF37]/5 border border-[#D4AF37]/20 space-y-2.5">
                      <p className="text-xs text-[#A3A3A3] leading-relaxed">
                        {msg.recommendation.summary}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {msg.recommendation.confirmButtonText && (
                          <button
                            onClick={() => {
                              setSelectedStrategyId('ins_strat_01');
                              setIsExecuteStrategyModalOpen(true);
                            }}
                            className="px-3 sm:px-3.5 py-1.5 rounded-lg bg-[#D4AF37] text-[#0A0A0A] text-xs font-mono font-bold hover:bg-[#F5E6AD] transition-colors shadow-sm active:scale-95"
                          >
                            {msg.recommendation.confirmButtonText}
                          </button>
                        )}
                        {msg.recommendation.cancelButtonText && (
                          <button
                            onClick={() => handleSend('Show me the detailed mathematical breakdown')}
                            className="px-3 py-1.5 rounded-lg bg-[#181818] hover:bg-[#222222] border border-[#262626] text-xs font-mono text-[#A3A3A3] active:scale-95"
                          >
                            {msg.recommendation.cancelButtonText}
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Suggested Follow Up Prompts */}
                  {!isUser && msg.suggestedFollowUps && (
                    <div className="pt-2 border-t border-[#1F1F1F] flex flex-wrap gap-1.5">
                      {msg.suggestedFollowUps.map((fu, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSend(fu)}
                          className="text-[9px] sm:text-[10px] font-mono px-2 py-1 rounded-md bg-[#181818] hover:bg-[#222222] border border-[#262626] text-[#A3A3A3] hover:text-[#D4AF37] transition-colors text-left"
                        >
                          → {fu}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex gap-2.5 sm:gap-3.5 items-center">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                <span className="material-symbols-outlined text-[15px] sm:text-[16px] animate-spin">sync</span>
              </div>
              <div className="px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-[#141414] border border-[#242424] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#D4AF37] animate-bounce"></span>
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#D4AF37] animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#D4AF37] animate-bounce [animation-delay:0.4s]"></span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 border-t border-[#1F1F1F] bg-[#121212]">
          <form
            onSubmit={e => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <div className="flex-1 relative flex items-center bg-[#181818] border border-[#282828] focus-within:border-[#D4AF37]/50 rounded-lg px-3 py-2 sm:px-3.5 sm:py-2.5 transition-colors">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask about cash flow, asset rebalance, taxes..."
                className="w-full bg-transparent text-xs sm:text-sm text-[#F5F5F5] placeholder-[#525252] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={!input.trim()}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#D4AF37] disabled:opacity-30 disabled:cursor-not-allowed text-[#0A0A0A] flex items-center justify-center hover:bg-[#F5E6AD] transition-all shadow-[0_0_12px_rgba(212,175,55,0.2)] shrink-0 active:scale-95"
            >
              <span className="material-symbols-outlined text-[18px] sm:text-[20px] font-bold">arrow_upward</span>
            </button>
          </form>
        </div>
      </div>

      {/* Right Intelligence Sidebar */}
      <div className="hidden lg:flex w-80 glass-panel rounded-xl p-5 flex-col justify-between overflow-y-auto no-scrollbar border border-[#242424]">
        <div>
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#1F1F1F]">
            <span className="material-symbols-outlined text-[#D4AF37] text-[20px]">tune</span>
            <h4 className="font-serif text-sm font-bold text-[#F5F5F5]">Financial Capabilities</h4>
          </div>

          <div className="space-y-3 text-xs font-mono">
            <div className="p-3 rounded-lg bg-[#141414] border border-[#242424] space-y-1">
              <div className="text-[#D4AF37] font-bold">Autonomous Tax Audit</div>
              <p className="text-[11px] text-[#A3A3A3] font-sans">
                Real-time tax loss harvesting and donor-advised fund deduction modeling.
              </p>
            </div>

            <div className="p-3 rounded-lg bg-[#141414] border border-[#242424] space-y-1">
              <div className="text-[#10B981] font-bold">Liquidity Stress Tester</div>
              <p className="text-[11px] text-[#A3A3A3] font-sans">
                Simulate sudden $1M+ capital calls against high-yield liquid buffers.
              </p>
            </div>

            <div className="p-3 rounded-lg bg-[#141414] border border-[#242424] space-y-1">
              <div className="text-[#3B82F6] font-bold">Multi-Currency Arbitrage</div>
              <p className="text-[11px] text-[#A3A3A3] font-sans">
                Live foreign exchange spread optimization across USD, INR, EUR, and CHF.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#1F1F1F]">
          <div className="p-3 rounded-lg bg-[#10B981]/10 border border-[#10B981]/20 text-[11px] font-mono text-[#10B981] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping"></span>
            <span>All queries encrypted end-to-end</span>
          </div>
        </div>
      </div>
    </div>
  );
};
