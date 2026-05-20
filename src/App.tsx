import { BrowserRouter, Routes, Route, Navigate, useLocation, Outlet } from 'react-router-dom';
import { FinanceProvider } from './context/FinanceContext';
import { useAuth } from '@clerk/clerk-react';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/Dashboard';
import TransactionsPage from './pages/Transactions';
import SetupPage from './pages/SetupPage';
import Layout from './components/Layout';
import IncomeSourcesPage from './pages/IncomeSources';
import CategoriesPage from './pages/Categories';
import BudgetsPage from './pages/Budgets';
import SavingsGoalsPage from './pages/SavingsGoals';
import ReportsPage from './pages/Reports';
import AIAssistantPage from './pages/AIAssistant';
import ReceiptScannerPage from './pages/ReceiptScanner';
import ProfilePage from './pages/Profile';

function ProtectedRoutes() {
  const { isSignedIn, isLoaded } = useAuth();
  const location = useLocation();
  const isDemoMode = localStorage.getItem('demoMode') === 'true';
  const isSetupCompleted = localStorage.getItem('setupCompleted') === 'true';

  if (!isLoaded && !isDemoMode) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[var(--bg-app)]">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isSignedIn && !isDemoMode) {
    return <Navigate to="/login" />;
  }

  if (!isSetupCompleted && location.pathname !== '/setup' && !isDemoMode) {
    return <Navigate to="/setup" />;
  }

  if (isSetupCompleted && location.pathname === '/setup' && !isDemoMode) {
    return <Navigate to="/dashboard" />;
  }

  return <Layout><Outlet /></Layout>;
}

function HomeRoute() {
  const { isSignedIn, isLoaded } = useAuth();
  const isDemoMode = localStorage.getItem('demoMode') === 'true';
  if (!isLoaded && !isDemoMode) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[var(--bg-app)]">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }
  if (isSignedIn || isDemoMode) {
    return <Navigate to="/dashboard" replace />;
  }
  return <LandingPage />;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isSignedIn, isLoaded } = useAuth();
  const isDemoMode = localStorage.getItem('demoMode') === 'true';
  if (!isLoaded && !isDemoMode) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[var(--bg-app)]">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }
  if (isSignedIn || isDemoMode) {
    return <Navigate to="/dashboard" replace />;
  }
  return <>{children}</>;
}

function SetupRoute() {
  const { isSignedIn, isLoaded } = useAuth();
  const isDemoMode = localStorage.getItem('demoMode') === 'true';
  
  if (!isLoaded && !isDemoMode) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[var(--bg-app)]">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }
  
  if (isDemoMode) return <Navigate to="/dashboard" />;
  if (!isSignedIn) return <Navigate to="/login" />;
  
  const isSetupCompleted = localStorage.getItem('setupCompleted') === 'true';
  if (isSetupCompleted) return <Navigate to="/dashboard" />;
  return <SetupPage />;
}

export default function App() {
  return (
    <FinanceProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomeRoute />} />
          <Route path="/login/*" element={<PublicRoute><LoginPage /></PublicRoute>} />
          <Route path="/register/*" element={<PublicRoute><RegisterPage /></PublicRoute>} />
          
          {/* Protected Routes */}
          <Route element={<ProtectedRoutes />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/transactions" element={<TransactionsPage />} />
            <Route path="/income-sources" element={<IncomeSourcesPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/budgets" element={<BudgetsPage />} />
            <Route path="/savings" element={<SavingsGoalsPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/assistant" element={<AIAssistantPage />} />
            <Route path="/scan" element={<ReceiptScannerPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
          <Route path="/setup" element={<SetupRoute />} />
        </Routes>
      </BrowserRouter>
    </FinanceProvider>
  );
}

