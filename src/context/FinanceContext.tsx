import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Coffee, Car, Home, Music, Tag } from 'lucide-react';
import { getTranslation, ValidKey } from '../locales';
import { useUser } from '@clerk/clerk-react';

export interface Transaction {
  id: number;
  type: 'income' | 'expense';
  merchant: string;
  category: string;
  amount: number;
  date: string;
  method: string;
}

export interface Category {
  id: number;
  name: string;
  type: string;
  icon: any;
  color: string;
}

export interface UserProfile {
  name: string;
  email: string;
  currency: string;
  theme: string;
  language: string;
  isDemo?: boolean;
}

interface FinanceContextType {
  transactions: Transaction[];
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  editTransaction: (id: number, tx: Partial<Transaction>) => void;
  deleteTransaction: (id: number) => void;
  categories: Category[];
  addCategory: (cat: Omit<Category, 'id'>) => void;
  profile: UserProfile;
  updateProfile: (profile: Partial<UserProfile>) => void;
  formatCurrency: (val: number) => string;
  t: (key: any) => string;
}

const DEMO_EMAIL = 'demo@wealth.com';

const DEMO_TRANSACTIONS: Transaction[] = [
  { id: 1, type: 'expense', merchant: 'CU дэлгүүр', category: 'Хоол', amount: 24800, date: '2026-05-13', method: 'Карт' },
  { id: 2, type: 'income', merchant: 'Freelance Design', category: 'Орлого', amount: 350000, date: '2026-05-12', method: 'Данс' },
  { id: 3, type: 'expense', merchant: 'Coffee Shop', category: 'Хоол', amount: 12000, date: '2026-05-11', method: 'QPay' },
];

const INITIAL_CATEGORIES: Category[] = [
  { id: 1, name: 'Хоол', type: 'зарлага', icon: Coffee, color: '#6366f1' },
  { id: 2, name: 'Унаа', type: 'зарлага', icon: Car, color: '#8b5cf6' },
  { id: 3, name: 'Түрээс', type: 'зарлага', icon: Home, color: '#ec4899' },
  { id: 4, name: 'Үзвэр үйлчилгээ', type: 'зарлага', icon: Music, color: '#14b8a6' },
];

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export function FinanceProvider({ children }: { children: ReactNode }) {
  const { user } = useUser();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('wealth_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore parse error
      }
    }
    return {
      name: 'MW User',
      email: '',
      currency: 'MNT',
      theme: 'dark',
      language: 'mn',
      isDemo: false
    };
  });

  useEffect(() => {
    localStorage.setItem('wealth_profile', JSON.stringify(profile));
    
    // Apply theme to document
    if (profile.theme === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  }, [profile]);

  useEffect(() => {
    const isLocalDemo = localStorage.getItem('demoMode') === 'true';
    
    if (user || isLocalDemo) {
      const email = user?.primaryEmailAddress?.emailAddress || '';
      const isDemo = isLocalDemo || email === DEMO_EMAIL || email === 'munkhiveel999@gmail.com' || email === 'iveeliveel999@gmail.com';
      
      setProfile(prev => ({
        ...prev,
        name: user?.fullName || (isLocalDemo ? 'Demo User' : prev.name),
        email: email || (isLocalDemo ? 'demo@wealth.local' : ''),
        isDemo: isDemo
      }));

      setTransactions(prev => {
        if (isDemo && prev.length === 0) {
          return DEMO_TRANSACTIONS;
        } else if (!isDemo && prev === DEMO_TRANSACTIONS) {
          return [];
        }
        return prev;
      });
    } else {
      setTransactions([]);
    }
  }, [user]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat(profile.language === 'en' ? 'en-US' : 'mn-MN', {
      style: 'currency',
      currency: profile.currency
    }).format(val);
  };

  const t = (key: ValidKey) => getTranslation(key, profile.language);

  const addTransaction = (tx: Omit<Transaction, 'id'>) => {
    const newTx = { ...tx, id: Date.now() };
    setTransactions(prev => [newTx, ...prev]);

    // Automatically create a category if it doesn't exist
    if (tx.category && tx.category !== 'Орлого' && tx.category !== 'Бусад') {
      const exists = categories.find(c => c.name.toLowerCase() === tx.category.toLowerCase());
      if (!exists) {
        setCategories(prev => [...prev, {
          id: Date.now() + 1,
          name: tx.category,
          type: tx.type === 'income' ? 'орлого' : 'зарлага',
          icon: Tag,
          color: '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0') // random color
        }]);
      }
    }
  };

  const editTransaction = (id: number, updatedTx: Partial<Transaction>) => {
    setTransactions(prev => prev.map(tx => tx.id === id ? { ...tx, ...updatedTx } : tx));
  };

  const deleteTransaction = (id: number) => {
    setTransactions(prev => prev.filter(tx => tx.id !== id));
  };

  const addCategory = (cat: Omit<Category, 'id'>) => {
    setCategories(prev => [...prev, { ...cat, id: Date.now() }]);
  };

  const updateProfile = (updatedProfile: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updatedProfile }));
  };

  return (
    <FinanceContext.Provider value={{
      transactions, addTransaction, editTransaction, deleteTransaction,
      categories, addCategory,
      profile, updateProfile,
      formatCurrency, t
    }}>
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (context === undefined) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
}
