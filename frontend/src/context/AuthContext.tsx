import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, CurrencyCode } from '../types/api';
import { api, DEMO_PROFILES } from '../services/apiService';

export type NavigationTab = 'dashboard' | 'ai_chat' | 'money' | 'fixed_expenses' | 'wealth' | 'planning' | 'settings';

interface AuthContextType {
  user: UserProfile;
  isAuthenticated: boolean;
  currency: CurrencyCode;
  activeTab: NavigationTab;
  isSearchOpen: boolean;
  isNewTxModalOpen: boolean;
  isAddExpenseOpen: boolean;
  isAddIncomeOpen: boolean;
  isAddFixedExpenseOpen: boolean;
  isExecuteStrategyModalOpen: boolean;
  isDetailedModelModalOpen: boolean;
  selectedStrategyId: string | null;
  selectedMonth: number;
  selectedYear: number;
  setSelectedMonth: (m: number) => void;
  setSelectedYear: (y: number) => void;
  setActiveTab: (tab: NavigationTab) => void;
  setIsSearchOpen: (open: boolean) => void;
  setIsNewTxModalOpen: (open: boolean) => void;
  setIsAddExpenseOpen: (open: boolean) => void;
  setIsAddIncomeOpen: (open: boolean) => void;
  setIsAddFixedExpenseOpen: (open: boolean) => void;
  setIsExecuteStrategyModalOpen: (open: boolean) => void;
  setIsDetailedModelModalOpen: (open: boolean) => void;
  setSelectedStrategyId: (id: string | null) => void;
  login: (identifier: string, passcode: string) => Promise<boolean>;
  register: (payload: { fullName: string; email: string; password: string }) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile>(DEMO_PROFILES[0]);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const currency: CurrencyCode = 'INR';
  const [activeTab, setActiveTab] = useState<NavigationTab>('dashboard');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isNewTxModalOpen, setIsNewTxModalOpen] = useState<boolean>(false);
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState<boolean>(false);
  const [isAddIncomeOpen, setIsAddIncomeOpen] = useState<boolean>(false);
  const [isAddFixedExpenseOpen, setIsAddFixedExpenseOpen] = useState<boolean>(false);
  const [isExecuteStrategyModalOpen, setIsExecuteStrategyModalOpen] = useState<boolean>(false);
  const [isDetailedModelModalOpen, setIsDetailedModelModalOpen] = useState<boolean>(false);
  const [selectedStrategyId, setSelectedStrategyId] = useState<string | null>(null);

  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState<number>(now.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState<number>(now.getFullYear());

  useEffect(() => {
    const token = localStorage.getItem('kratos_access_token');
    if (token) {
      api.getCurrentUser()
        .then(res => {
          if (res.data) {
            setUser(res.data);
            setIsAuthenticated(true);
          } else {
            setIsAuthenticated(false);
          }
        })
        .catch(() => {
          api.removeToken();
          setIsAuthenticated(false);
        });
    } else {
      setIsAuthenticated(false);
    }
  }, []);

  const login = async (identifier: string, passcode: string): Promise<boolean> => {
    const res = await api.login(identifier, passcode);
    if (res.data?.user) {
      setUser(res.data.user);
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const register = async (payload: { fullName: string; email: string; password: string }): Promise<boolean> => {
    const res = await api.register({
      ...payload,
      preferredCurrency: 'INR',
    });
    if (res.data?.user) {
      setUser(res.data.user);
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    api.removeToken();
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        currency,
        activeTab,
        isSearchOpen,
        isNewTxModalOpen,
        isAddExpenseOpen,
        isAddIncomeOpen,
        isAddFixedExpenseOpen,
        isExecuteStrategyModalOpen,
        isDetailedModelModalOpen,
        selectedStrategyId,
        selectedMonth,
        selectedYear,
        setSelectedMonth,
        setSelectedYear,
        setActiveTab,
        setIsSearchOpen,
        setIsNewTxModalOpen,
        setIsAddExpenseOpen,
        setIsAddIncomeOpen,
        setIsAddFixedExpenseOpen,
        setIsExecuteStrategyModalOpen,
        setIsDetailedModelModalOpen,
        setSelectedStrategyId,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
