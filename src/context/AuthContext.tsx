import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, CurrencyCode } from '../types/api';
import { api, DEMO_PROFILES } from '../services/apiService';

export type NavigationTab = 'dashboard' | 'intelligence' | 'ai_chat' | 'money' | 'wealth' | 'planning' | 'specs' | 'settings';

interface AuthContextType {
  user: UserProfile;
  isAuthenticated: boolean;
  currency: CurrencyCode;
  activeTab: NavigationTab;
  isSearchOpen: boolean;
  isNewTxModalOpen: boolean;
  isExecuteStrategyModalOpen: boolean;
  isDetailedModelModalOpen: boolean;
  selectedStrategyId: string | null;
  setCurrency: (c: CurrencyCode) => void;
  setActiveTab: (tab: NavigationTab) => void;
  setIsSearchOpen: (open: boolean) => void;
  setIsNewTxModalOpen: (open: boolean) => void;
  setIsExecuteStrategyModalOpen: (open: boolean) => void;
  setIsDetailedModelModalOpen: (open: boolean) => void;
  setSelectedStrategyId: (id: string | null) => void;
  login: (identifier: string, passcode: string) => Promise<boolean>;
  logout: () => void;
  switchProfile: (profileId: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile>(DEMO_PROFILES[0]);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [currency, setCurrencyState] = useState<CurrencyCode>('USD');
  const [activeTab, setActiveTab] = useState<NavigationTab>('dashboard');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isNewTxModalOpen, setIsNewTxModalOpen] = useState<boolean>(false);
  const [isExecuteStrategyModalOpen, setIsExecuteStrategyModalOpen] = useState<boolean>(false);
  const [isDetailedModelModalOpen, setIsDetailedModelModalOpen] = useState<boolean>(false);
  const [selectedStrategyId, setSelectedStrategyId] = useState<string | null>(null);

  useEffect(() => {
    // Load initial user
    api.getCurrentUser().then(res => {
      if (res.data) {
        setUser(res.data);
        setCurrencyState(res.data.preferredCurrency || 'USD');
      }
    });
  }, []);

  const setCurrency = (c: CurrencyCode) => {
    setCurrencyState(c);
  };

  const login = async (identifier: string, passcode: string): Promise<boolean> => {
    // Match demo accounts or authenticate
    const matched = DEMO_PROFILES.find(p => p.email.toLowerCase() === identifier.toLowerCase() || p.name.toLowerCase().includes(identifier.toLowerCase())) || DEMO_PROFILES[0];
    setUser(matched);
    setCurrencyState(matched.preferredCurrency);
    setIsAuthenticated(true);
    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const switchProfile = async (profileId: string) => {
    const res = await api.switchProfile(profileId);
    if (res.data) {
      setUser(res.data);
      setCurrencyState(res.data.preferredCurrency);
    }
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
        isExecuteStrategyModalOpen,
        isDetailedModelModalOpen,
        selectedStrategyId,
        setCurrency,
        setActiveTab,
        setIsSearchOpen,
        setIsNewTxModalOpen,
        setIsExecuteStrategyModalOpen,
        setIsDetailedModelModalOpen,
        setSelectedStrategyId,
        login,
        logout,
        switchProfile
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
