import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { MobileNav } from './components/layout/MobileNav';
import { DashboardView } from './components/dashboard/DashboardView';
import { AICFOView } from './components/ai/AICFOView';
import { MoneyTransactionsView } from './components/money/MoneyTransactionsView';
import { FixedExpensesView } from './components/recurring/FixedExpensesView';
import { WealthView } from './components/wealth/WealthView';
import { PlanningView } from './components/planning/PlanningView';
import { SettingsView } from './components/settings/SettingsView';
import { AuthView } from './components/auth/AuthView';
import { AddExpenseModal } from './components/modals/AddExpenseModal';
import { AddIncomeModal } from './components/modals/AddIncomeModal';
import { AddFixedExpenseModal } from './components/modals/AddFixedExpenseModal';
import { CommandPaletteModal } from './components/modals/CommandPaletteModal';

const MainLayout: React.FC = () => {
  const { isAuthenticated, activeTab } = useAuth();
  const [refreshKey, setRefreshKey] = useState(0);

  const triggerRefresh = () => {
    setRefreshKey(k => k + 1);
  };

  if (!isAuthenticated) {
    return <AuthView />;
  }

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView key={refreshKey} />;
      case 'ai_chat':
        return <AICFOView key={refreshKey} />;
      case 'money':
        return <MoneyTransactionsView key={refreshKey} />;
      case 'fixed_expenses':
        return <FixedExpensesView key={refreshKey} />;
      case 'wealth':
        return <WealthView key={refreshKey} />;
      case 'planning':
        return <PlanningView key={refreshKey} />;
      case 'settings':
        return <SettingsView key={refreshKey} />;
      default:
        return <DashboardView key={refreshKey} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5] flex selection:bg-[#D4AF37]/30 selection:text-[#FFFFFF]">
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        <Header />

        <main className="flex-1 px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6 lg:pt-22 pb-28 lg:pb-12 max-w-7xl w-full mx-auto overflow-x-hidden">
          {renderActiveView()}
        </main>

        {/* Mobile Navigation Bar */}
        <MobileNav />
      </div>

      {/* Global Modals */}
      <AddExpenseModal onExpenseAdded={triggerRefresh} />
      <AddIncomeModal onIncomeAdded={triggerRefresh} />
      <AddFixedExpenseModal onFixedExpenseAdded={triggerRefresh} />
      <CommandPaletteModal />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <MainLayout />
    </AuthProvider>
  );
}
