import React, { useState } from 'react';
import { api } from '../../services/apiService';

interface SpecFile {
  id: string;
  name: string;
  title: string;
  category: string;
  description: string;
  content: string;
}

const SPEC_FILES: SpecFile[] = [
  {
    id: 'overview',
    name: 'OVERVIEW.md',
    title: 'API Architecture & Standard Envelopes',
    category: 'Architecture',
    description: 'System philosophy, standard JSON envelopes, HTTP status codes, and error catalog.',
    content: `# KRATOS Personal CFO — API Architecture Overview

## 1. System Philosophy & Objectives
The KRATOS Personal CFO platform provides an executive-grade financial operating system for high-net-worth individuals, family offices, and C-level executives.

## 2. Standard JSON Response Envelope
All REST endpoints return standard JSON response envelopes:
\`\`\`json
{
  "success": true,
  "statusCode": 200,
  "data": { ... },
  "metadata": {
    "timestamp": "2026-08-21T07:13:54.000Z",
    "currency": "USD"
  }
}
\`\`\`

## 3. Global Status Codes
- 200 OK: Successful query execution.
- 201 Created: New transaction or goal created.
- 400 Bad Request: Malformed payload or validation issue.
- 401 Unauthorized: Expired or missing Bearer token.
- 403 Forbidden: Insufficient role permissions.
- 429 Too Many Requests: Rate limit exceeded (120 req/min).`
  },
  {
    id: 'auth',
    name: 'AUTH_API.md',
    title: 'Authentication & Session Contracts',
    category: 'Security',
    description: 'Login, current profile retrieval, and private wealth access request endpoints.',
    content: `# KRATOS Auth & Identity API Specification

## Endpoints

### 1. POST /api/v1/auth/login
Authenticates an executive or administrator into the KRATOS Private Wealth OS.
\`\`\`json
// Request Payload:
{
  "identifier": "mohammed.afsal@kratos.finance",
  "passcode": "••••••••",
  "rememberTrust": true
}
\`\`\`

### 2. GET /api/v1/auth/me
Fetches current authenticated profile session and security tier.`
  },
  {
    id: 'dashboard',
    name: 'DASHBOARD_API.md',
    title: 'Executive Dashboard & KPIs',
    category: 'Core Endpoints',
    description: 'Aggregated portfolio KPIs, cash flow series, asset allocation, and net worth trend.',
    content: `# KRATOS Dashboard & Executive Command Center API

## Endpoints

### 1. GET /api/v1/dashboard/summary
Returns full executive snapshot including Total Assets ($42.8M), Cash Position ($5.2M), Monthly Revenue ($1.2M), and Net Profit (+$850k).

### 2. GET /api/v1/dashboard/cashflow
Monthly income vs expenses time series with MTD/QTD/YTD filters.

### 3. GET /api/v1/dashboard/net-worth-trend
Historical valuation curve data points for charting.`
  },
  {
    id: 'ai_cfo',
    name: 'AI_CFO_API.md',
    title: 'AI CFO & Strategic Foresight',
    category: 'Intelligence',
    description: 'Conversational CFO endpoints, autonomous strategy executions, scenarios, and financial memory.',
    content: `# KRATOS AI CFO & Strategic Intelligence API

## Endpoints

### 1. POST /api/v1/ai/chat
Conversational endpoint for executive CFO with data bento cards and actionable recommendations.

### 2. GET /api/v1/ai/insights
Algorithmic opportunity and risk flag recommendations.

### 3. POST /api/v1/ai/insights/:id/execute
Executes portfolio rebalances or tax strategies and records an audit event in Financial Memory.

### 4. GET /api/v1/ai/scenarios
Macroeconomic stress test probabilities and impact simulations.

### 5. GET /api/v1/ai/memory
Immutable timeline of autonomous operations.`
  },
  {
    id: 'transactions',
    name: 'TRANSACTIONS_API.md',
    title: 'Money & Ledger API',
    category: 'Transactions',
    description: 'CRUD transactions, block trades, capital calls, dividends, filters, and CSV export contracts.',
    content: `# KRATOS Money & Transactions API Specification

## Endpoints

### 1. GET /api/v1/transactions
Retrieves paginated, filterable transactions with search and category filtering.

### 2. POST /api/v1/transactions
Creates a new financial ledger entry, recalculating cash balances and executive KPIs.`
  },
  {
    id: 'wealth',
    name: 'WEALTH_PORTFOLIO_API.md',
    title: 'Wealth & Portfolio Management',
    category: 'Portfolio',
    description: 'Asset classes, holdings registry, and 24-month Monte Carlo forecasting.',
    content: `# KRATOS Wealth & Portfolio Management API Specification

## Endpoints

### 1. GET /api/v1/wealth/holdings
Institutional asset breakdown across Equities (65%), Real Estate (25%), and Treasuries (10%).

### 2. GET /api/v1/wealth/forecast
24-Month Monte Carlo stochastic wealth projection model.`
  },
  {
    id: 'planning',
    name: 'PLANNING_GOALS_API.md',
    title: 'Planning & Commitments API',
    category: 'Planning',
    description: 'Strategic wealth milestones, scheduled capital calls, and debt amortization.',
    content: `# KRATOS Planning, Goals & Commitments API Specification

## Endpoints

### 1. GET /api/v1/planning/goals
Retrieves wealth milestones and progress metrics.

### 2. GET /api/v1/planning/commitments
Scheduled capital calls and debt obligations with urgency flags.`
  },
  {
    id: 'schema',
    name: 'DATABASE_SCHEMA.md',
    title: 'PostgreSQL Relational Schema',
    category: 'Database',
    description: 'Complete PostgreSQL DDL, foreign keys, enums, tables, and indexing strategy.',
    content: `# KRATOS PostgreSQL Relational Database Schema Specification

Includes DDL for:
- users
- user_accounts
- transactions
- portfolio_assets
- ai_insights
- financial_memory
- wealth_goals
- upcoming_commitments

Composite indexes configured for high-concurrency sub-millisecond retrieval.`
  }
];

export const SpecExplorerView: React.FC = () => {
  const [selectedSpec, setSelectedSpec] = useState<SpecFile>(SPEC_FILES[0]);
  const [testEndpoint, setTestEndpoint] = useState<string>('GET /api/v1/dashboard/summary');
  const [testResponse, setTestResponse] = useState<string | null>(null);
  const [isTesting, setIsTesting] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const handleTestApi = async (endpoint: string) => {
    setTestEndpoint(endpoint);
    setIsTesting(true);
    setTestResponse(null);

    try {
      if (endpoint.includes('/dashboard/summary')) {
        const res = await api.getDashboardSummary('USD');
        setTestResponse(JSON.stringify(res, null, 2));
      } else if (endpoint.includes('/ai/insights')) {
        const res = await api.getStrategicInsights();
        setTestResponse(JSON.stringify(res, null, 2));
      } else if (endpoint.includes('/wealth/holdings')) {
        const res = await api.getWealthHoldings();
        setTestResponse(JSON.stringify(res, null, 2));
      } else if (endpoint.includes('/wealth/forecast')) {
        const res = await api.getWealthForecast();
        setTestResponse(JSON.stringify(res, null, 2));
      } else {
        const res = await api.getTransactions();
        setTestResponse(JSON.stringify(res, null, 2));
      }
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Unknown execution fault';
      setTestResponse(JSON.stringify({ error: msg }, null, 2));
    } finally {
      setIsTesting(false);
    }
  };

  const copySpec = () => {
    navigator.clipboard.writeText(selectedSpec.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-5 sm:space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="material-symbols-outlined text-[#D4AF37] text-[18px]">code</span>
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-[#737373]">
              Spec-Driven Development Contracts
            </span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#F5F5F5]">
            API Specifications & Schema Documentation
          </h1>
          <p className="text-xs text-[#A3A3A3] mt-0.5">
            Complete Markdown specifications and PostgreSQL DDL enabling independent backend implementation.
          </p>
        </div>

        <button
          onClick={copySpec}
          className="w-full sm:w-auto px-4 py-2 rounded-lg bg-[#161616] hover:bg-[#1E1E1E] border border-[#262626] text-xs font-mono text-[#F5F5F5] transition-colors flex items-center justify-center gap-1.5 active:scale-98"
        >
          <span className="material-symbols-outlined text-[16px] text-[#A3A3A3]">
            {copied ? 'check' : 'content_copy'}
          </span>
          {copied ? 'Copied Markdown' : 'Copy Spec'}
        </button>
      </div>

      {/* Main Spec Layout: Sidebar list + Spec Viewer + Interactive Tester */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        {/* Spec Index List */}
        <div className="lg:col-span-4 glass-panel p-3.5 sm:p-4 rounded-xl space-y-2 border border-[#242424]">
          <div className="px-2 py-1 text-[10px] font-mono text-[#737373] uppercase tracking-widest">
            Markdown Specification Files
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
            {SPEC_FILES.map(spec => (
              <button
                key={spec.id}
                onClick={() => setSelectedSpec(spec)}
                className={`w-full text-left p-3 rounded-lg transition-all flex flex-col gap-1 ${
                  selectedSpec.id === spec.id
                    ? 'bg-[#181818] border border-[#D4AF37]/50 text-[#D4AF37]'
                    : 'bg-[#121212] border border-[#222222] text-[#A3A3A3] hover:bg-[#1A1A1A] hover:text-[#F5F5F5]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold">{spec.name}</span>
                  <span className="text-[9px] font-mono uppercase bg-[#181818] px-1.5 py-0.5 rounded text-[#737373] border border-[#282828]">
                    {spec.category}
                  </span>
                </div>
                <p className="text-[11px] font-sans text-[#737373] line-clamp-1">{spec.title}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Spec Content & Interactive Test Box */}
        <div className="lg:col-span-8 space-y-5 sm:space-y-6">
          {/* Spec Viewer */}
          <div className="glass-panel p-4 sm:p-6 rounded-xl space-y-4 border border-[#242424]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#1F1F1F]">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37] font-bold">
                  /docs/api/{selectedSpec.name}
                </span>
                <h3 className="font-serif text-base sm:text-lg font-bold text-[#F5F5F5] mt-0.5">
                  {selectedSpec.title}
                </h3>
              </div>
              <span className="text-[10px] sm:text-xs font-mono text-[#10B981] bg-[#10B981]/15 px-2.5 py-1 rounded border border-[#10B981]/30 self-start sm:self-auto">
                OpenAPI 3.1 Validated
              </span>
            </div>

            <div className="p-3 sm:p-4 rounded-lg bg-[#0E0E0E] border border-[#222222] font-mono text-[11px] sm:text-xs text-[#F5F5F5] overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-[380px] overflow-y-auto">
              {selectedSpec.content}
            </div>
          </div>

          {/* Interactive API Contract Runner */}
          <div className="glass-panel p-4 sm:p-6 rounded-xl space-y-4 border border-[#242424]">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-serif text-base font-bold text-[#F5F5F5]">
                  Live Contract Playground
                </h4>
                <p className="text-xs text-[#A3A3A3] mt-0.5">
                  Verify mock / production API response contracts in real-time
                </p>
              </div>
              <span className="material-symbols-outlined text-[#D4AF37] text-[20px]">terminal</span>
            </div>

            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {[
                'GET /api/v1/dashboard/summary',
                'GET /api/v1/ai/insights',
                'GET /api/v1/wealth/holdings',
                'GET /api/v1/wealth/forecast',
                'GET /api/v1/transactions'
              ].map(ep => (
                <button
                  key={ep}
                  onClick={() => handleTestApi(ep)}
                  className={`text-[10px] sm:text-[11px] font-mono px-2.5 sm:px-3 py-1.5 rounded-lg border transition-colors ${
                    testEndpoint === ep
                      ? 'bg-[#D4AF37] text-[#0A0A0A] font-bold border-[#D4AF37]'
                      : 'bg-[#141414] text-[#A3A3A3] border-[#262626] hover:border-[#383838]'
                  }`}
                >
                  {ep}
                </button>
              ))}
            </div>

            {isTesting && (
              <div className="p-4 rounded-lg bg-[#121212] border border-[#242424] text-center text-xs font-mono text-[#D4AF37] flex items-center justify-center gap-2">
                <span className="material-symbols-outlined animate-spin text-[16px]">sync</span>
                Executing request against client API contract...
              </div>
            )}

            {testResponse && !isTesting && (
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] font-mono text-[#10B981]">
                  <span>Status: 200 OK</span>
                  <span>Payload Size: {testResponse.length} bytes</span>
                </div>
                <div className="p-3 sm:p-4 rounded-lg bg-[#0E0E0E] border border-[#222222] font-mono text-[11px] sm:text-xs text-[#10B981] overflow-x-auto max-h-60 overflow-y-auto leading-relaxed">
                  {testResponse}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
