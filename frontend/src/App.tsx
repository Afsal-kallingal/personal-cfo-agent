import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { MobileNav } from './components/layout/MobileNav';
import { DashboardView } from './components/dashboard/DashboardView';
import { IntelligenceView } from './components/intelligence/IntelligenceView';
import { AICFOView } from './components/ai/AICFOView';
import { MoneyTransactionsView } from './components/money/MoneyTransactionsView';
import { WealthView } from './components/wealth/WealthView';
import { PlanningView } from './components/planning/PlanningView';
import { SpecExplorerView } from './components/specs/SpecExplorerView';
import { SettingsView } from './components/settings/SettingsView';
import { AuthView } from './components/auth/AuthView';
import { NewTransactionModal } from './components/modals/NewTransactionModal';
import { ExecuteStrategyModal } from './components/modals/ExecuteStrategyModal';
import { DetailedModelModal } from './components/modals/DetailedModelModal';
import { CommandPaletteModal } from './components/modals/CommandPaletteModal';

const MainLayout: React.FC = () => {
  const { isAuthenticated, activeTab } = useAuth();

  if (!isAuthenticated) {
    return <AuthView />;
  }

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView />;
      case 'intelligence':
        return <IntelligenceView />;
      case 'ai_chat':
        return <AICFOView />;
      case 'money':
        return <MoneyTransactionsView />;
      case 'wealth':
        return <WealthView />;
      case 'planning':
        return <PlanningView />;
      case 'specs':
        return <SpecExplorerView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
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
      <NewTransactionModal />
      <ExecuteStrategyModal />
      <DetailedModelModal />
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
