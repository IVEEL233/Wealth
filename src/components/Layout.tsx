import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Wallet, 
  Tags, 
  Target, 
  PieChart, 
  Bot, 
  ScanLine, 
  Settings, 
  Menu,
  CreditCard
} from 'lucide-react';
import { useClerk, UserButton } from '@clerk/clerk-react';
import { useFinance } from '@/context/FinanceContext';

const navItemsInfo = [
  { key: 'dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { key: 'transactions', icon: CreditCard, path: '/transactions' },
  { key: 'income', icon: Wallet, path: '/income-sources' },
  { key: 'categories', icon: Tags, path: '/categories' },
  { key: 'budgets', icon: Target, path: '/budgets' },
  { key: 'savings', icon: Wallet, path: '/savings' },
  { key: 'reports', icon: PieChart, path: '/reports' },
  { key: 'receipt', icon: ScanLine, path: '/scan' },
  { key: 'aiAssistant', icon: Bot, path: '/assistant' },
];

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [smartInput, setSmartInput] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const { profile, t } = useFinance();

  const handleSmartAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (smartInput.trim()) {
      // Pass the query to the transactions page
      navigate('/transactions?add=' + encodeURIComponent(smartInput));
      setSmartInput('');
    }
  };

  return (
    <div className="h-[100dvh] w-full bg-[var(--bg-app)] font-sans text-[var(--text-secondary)] flex relative overflow-hidden">
      {/* Dynamic Background Effects */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-emerald-500/10 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen" />
      </div>
      {/* Mobile sidebar overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 lg:hidden backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[var(--bg-surface)]/80 backdrop-blur-md border-r border-black/5 dark:border-white/5 transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:w-64 flex flex-col p-6 space-y-8 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <Link to="/dashboard" className="flex items-center gap-3 mb-2 hover:opacity-80 transition-opacity group">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-all duration-300 relative overflow-hidden shrink-0">
             <span className="text-white font-serif text-[17px] tracking-tighter leading-none mt-1">MW</span>
          </div>
        </Link>

        <nav className="flex-1 overflow-y-auto space-y-1.5 -mx-2 px-2 scrollbar-none">
          {navItemsInfo.map((item) => {
            const active = location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.key}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
                  active 
                    ? 'bg-black/5 dark:bg-white/10 text-[var(--text-primary)] shadow-sm' 
                    : 'text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                <item.icon className={`w-4 h-4 ${active ? 'text-indigo-500' : 'opacity-70'}`} />
                {t(item.key as any)}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-4 space-y-1">
          <Link
            to="/profile"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/5 transition-all duration-200"
          >
            <Settings className="w-4 h-4 opacity-70" />
            {t('profileSettings')}
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <header className="h-20 flex items-center justify-between px-8 bg-transparent mb-4 sticky top-0 z-30 pt-8">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 -ml-2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="flex-1 max-w-xl hidden lg:block">
             {/* Removed smart add input */}
          </div>

          <div className="flex-1 flex items-center justify-end gap-4 ml-8">
            {profile.isDemo && (
              <span className="hidden sm:inline-flex h-10 px-4 items-center justify-center gap-1.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-semibold text-sm">
                Demo Account
              </span>
            )}
            {localStorage.getItem('demoMode') ? (
              <button
                onClick={() => {
                  localStorage.removeItem('demoMode');
                  window.location.href = '/';
                }}
                className="h-10 px-4 text-sm font-semibold text-[var(--text-primary)] bg-indigo-600 rounded-xl hover:bg-indigo-700 transition flex items-center justify-center"
              >
                Гарах
              </button>
            ) : (
              <UserButton appearance={{ elements: { userButtonAvatarBox: "w-10 h-10 border-2 border-[var(--border-subtle)]" } }} afterSignOutUrl="/login" />
            )}
          </div>
        </header>

        <main className="flex-1 overflow-auto flex flex-col p-8 pt-0">
          <div className="w-full mx-auto pb-20">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
