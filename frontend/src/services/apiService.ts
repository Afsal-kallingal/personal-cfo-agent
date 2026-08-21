import {
  UserProfile,
  DashboardSummaryData,
  CashFlowPoint,
  NetWorthPoint,
  Transaction,
  StrategicInsight,
  MarketScenario,
  FinancialMemoryItem,
  ChatMessage,
  AssetClassHolding,
  WealthForecastData,
  WealthGoal,
  UpcomingCommitment,
  ApiResponse,
  CurrencyCode
} from '../types/api';

const API_BASE_URL = '/api/v1';
const TOKEN_KEY = 'kratos_access_token';

/**
 * Universal Indian Rupee (INR) Formatter adhering to standard Indian numbering conventions
 */
export function formatCurrency(amount: number, _currency?: CurrencyCode): string {
  if (isNaN(amount) || amount === null || amount === undefined) return '₹0';
  const isNegative = amount < 0;
  const absAmt = Math.abs(amount);

  let formatted = '';
  if (absAmt >= 10000000) {
    formatted = `₹${(absAmt / 10000000).toFixed(2)}Cr`;
  } else if (absAmt >= 100000) {
    formatted = `₹${(absAmt / 100000).toFixed(2)}L`;
  } else if (absAmt >= 1000) {
    formatted = `₹${absAmt.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
  } else {
    formatted = `₹${absAmt.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
  }

  return isNegative ? `-${formatted}` : formatted;
}

export interface FixedExpenseItem {
  id: string;
  title: string;
  payee: string;
  category: string;
  amount: number;
  currency: string;
  frequency: string;
  dueDayOfMonth: number;
  nextBillingDate: string;
  isActive: boolean;
  autoPay: boolean;
}

export const DEMO_PROFILES: UserProfile[] = [
  {
    id: 'usr_afsal_01',
    name: 'Afsal Kallingal',
    email: 'afsalkallingal7@gmail.com',
    role: 'EXECUTIVE_CFO',
    title: 'Chief Financial Officer & Founder',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    preferredCurrency: 'INR',
    lastLogin: '2026-08-22T00:45:00.000Z',
    securityTier: 'TIER_1_SOVEREIGN'
  }
];

class ApiClient {
  private getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  public setToken(token: string) {
    localStorage.setItem(TOKEN_KEY, token);
  }

  public removeToken() {
    localStorage.removeItem(TOKEN_KEY);
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const token = this.getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
      });

      if (!response.ok) {
        if (response.status === 401) {
          this.removeToken();
        }
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`);
      }

      const result = await response.json();
      return result;
    } catch (err: any) {
      console.warn(`[KRATOS API] Request failed for ${endpoint}:`, err.message);
      throw err;
    }
  }

  // Authentication & Registration
  async login(identifier: string, passcode: string): Promise<ApiResponse<{ accessToken: string; expiresIn: number; user: UserProfile }>> {
    const res = await this.request<{ accessToken: string; expiresIn: number; user: UserProfile }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ identifier, passcode }),
    });

    if (res.data?.accessToken) {
      this.setToken(res.data.accessToken);
    }
    return res;
  }

  async register(payload: { fullName: string; email: string; password: string; preferredCurrency?: string }): Promise<ApiResponse<{ accessToken: string; expiresIn: number; user: UserProfile }>> {
    const res = await this.request<{ accessToken: string; expiresIn: number; user: UserProfile }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    if (res.data?.accessToken) {
      this.setToken(res.data.accessToken);
    }
    return res;
  }

  async getCurrentUser(): Promise<ApiResponse<UserProfile>> {
    return this.request<UserProfile>('/auth/me');
  }

  // Dashboard & Analytics
  async getDashboardSummary(currency: CurrencyCode = 'INR', period: string = 'MTD'): Promise<ApiResponse<DashboardSummaryData>> {
    return this.request<DashboardSummaryData>(`/dashboard/summary?currency=${currency}&period=${period}`);
  }

  async getCashFlowSeries(timeframe: string = '6M'): Promise<ApiResponse<CashFlowPoint[]>> {
    const res = await this.request<{ timeframe: string; currency: string; dataPoints: CashFlowPoint[] }>('/dashboard/cashflow');
    return {
      success: true,
      statusCode: 200,
      data: res.data?.dataPoints || [],
    };
  }

  async getNetWorthTrend(period: string = '1Y'): Promise<ApiResponse<NetWorthPoint[]>> {
    const res = await this.request<{ period: string; currency: string; dataPoints: NetWorthPoint[] }>('/dashboard/net-worth-trend');
    return {
      success: true,
      statusCode: 200,
      data: res.data?.dataPoints || [],
    };
  }

  // Transactions (Incomes & Expenses)
  async getTransactions(search?: string, filter?: string, page: number = 1, limit: number = 50): Promise<ApiResponse<Transaction[]>> {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (filter && filter !== 'ALL') params.append('category', filter);
    params.append('page', page.toString());
    params.append('limit', limit.toString());

    return this.request<Transaction[]>(`/transactions?${params.toString()}`);
  }

  async createTransaction(tx: { title: string; category: string; amount: number; type: 'INFLOW' | 'OUTFLOW'; account?: string; notes?: string }): Promise<ApiResponse<any>> {
    return this.request('/transactions', {
      method: 'POST',
      body: JSON.stringify({
        ...tx,
        currency: 'INR',
      }),
    });
  }

  async deleteTransaction(transactionId: string): Promise<ApiResponse<any>> {
    return this.request(`/transactions/${transactionId}`, {
      method: 'DELETE',
    });
  }

  // Fixed Monthly Recurring Expenses
  async getFixedExpenses(): Promise<ApiResponse<FixedExpenseItem[]>> {
    return this.request<FixedExpenseItem[]>('/recurring-payments');
  }

  async createFixedExpense(exp: { title: string; payee?: string; category: string; amount: number; dueDayOfMonth: number; autoPay?: boolean }): Promise<ApiResponse<FixedExpenseItem>> {
    return this.request('/recurring-payments', {
      method: 'POST',
      body: JSON.stringify({
        ...exp,
        currency: 'INR',
        frequency: 'MONTHLY',
      }),
    });
  }

  async deleteFixedExpense(paymentId: string): Promise<ApiResponse<any>> {
    return this.request(`/recurring-payments/${paymentId}`, {
      method: 'DELETE',
    });
  }

  async getMonthlyFixedSummary(): Promise<ApiResponse<{ totalFixedMonthly: number; currency: string; activeCommitmentsCount: number; categoryBreakdown: Record<string, number> }>> {
    return this.request('/recurring-payments/monthly-summary');
  }

  // Wealth & Assets
  async getWealthHoldings(): Promise<ApiResponse<{ totalPortfolioAUM: number; formattedAUM: string; currency: CurrencyCode; assetClasses: AssetClassHolding[] }>> {
    return this.request('/wealth/holdings');
  }

  async getWealthForecast(): Promise<ApiResponse<WealthForecastData>> {
    return this.request<WealthForecastData>('/wealth/forecast');
  }

  // Planning, Goals & Commitments
  async getGoals(): Promise<ApiResponse<WealthGoal[]>> {
    return this.request<WealthGoal[]>('/planning/goals');
  }

  async getUpcomingCommitments(): Promise<ApiResponse<UpcomingCommitment[]>> {
    return this.request<UpcomingCommitment[]>('/planning/commitments');
  }

  // AI Strategic Insights
  async getStrategicInsights(): Promise<ApiResponse<StrategicInsight[]>> {
    return this.request<StrategicInsight[]>('/ai/insights');
  }

  async executeStrategy(insightId: string): Promise<ApiResponse<any>> {
    return this.request(`/ai/insights/${insightId}/execute`, {
      method: 'POST',
    });
  }

  async getMarketScenarios(): Promise<ApiResponse<MarketScenario[]>> {
    return this.request<MarketScenario[]>('/ai/scenarios');
  }

  async getFinancialMemory(): Promise<ApiResponse<FinancialMemoryItem[]>> {
    return this.request<FinancialMemoryItem[]>('/ai/memory');
  }

  async sendChatMessage(message: string, currency: CurrencyCode = 'INR', sessionId?: string): Promise<ApiResponse<ChatMessage>> {
    return this.request<ChatMessage>('/ai/chat', {
      method: 'POST',
      body: JSON.stringify({ message, currency: 'INR', sessionId: sessionId || 'ses_exec_001' }),
    });
  }
}

export const api = new ApiClient();
