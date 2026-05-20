import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Bot, Upload, Sparkles, Receipt, Check, Search, Calendar, Filter } from 'lucide-react';
import { useFinance } from '@/context/FinanceContext';

export default function Transactions() {
  const { transactions, addTransaction, editTransaction, formatCurrency, t } = useFinance();
  const [activeTab, setActiveTab] = useState<'all' | 'ai' | 'manual' | 'edit'>('all');
  const [smartInput, setSmartInput] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const [editingTx, setEditingTx] = useState<any>(null);

  useEffect(() => {
    const addQuery = searchParams.get('add');
    if (addQuery) {
      setActiveTab('ai');
      setSmartInput(addQuery);
      // Optional: automatically add it or just populate the input
      setTimeout(() => {
        setSearchParams({}, { replace: true });
      }, 0);
    }
  }, [searchParams, setSearchParams]);

  const handleManualAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const amount = Number(formData.get('amount'));
    const category = formData.get('category') as string;
    const method = formData.get('method') as string || 'Карт';
    
    addTransaction({
      type: category === 'income' ? 'income' : 'expense',
      merchant: formData.get('merchant') as string,
      category: category === 'income' ? 'Орлого' : category,
      amount: amount,
      date: formData.get('date') as string,
      method: method
    });
    
    setActiveTab('all');
  };

  const handleEdit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingTx) return;

    const formData = new FormData(e.currentTarget);
    const amount = Number(formData.get('amount'));
    const category = formData.get('category') as string;
    const method = formData.get('method') as string || 'Карт';

    editTransaction(editingTx.id, {
      type: category === 'income' ? 'income' : 'expense',
      merchant: formData.get('merchant') as string,
      category: category === 'income' ? 'Орлого' : category,
      amount: amount,
      date: formData.get('date') as string,
      method: method
    });

    setEditingTx(null);
    setActiveTab('all');
  };

  const startEditing = (tx: any) => {
    setEditingTx(tx);
    setActiveTab('edit');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSmartAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!smartInput.trim()) return;

    let inputText = smartInput.trim();
    let method = 'Апп';
    
    const words = inputText.split(/\s+/);
    const lastWord = words.length > 0 ? words[words.length - 1].toLowerCase() : '';
    
    if (['карт', 'бэлэн', 'данс', 'qpay', 'бусад'].includes(lastWord)) {
      method = lastWord.charAt(0).toUpperCase() + lastWord.slice(1);
      if (method.toLowerCase() === 'qpay') method = 'QPay';
      
      // remove the method word from the end
      inputText = inputText.slice(0, -(lastWord.length)).trim();
    }

    let amount = 0;
    const numberMatch = inputText.replace(/,/g, '').match(/\d+/);
    if (numberMatch) amount = Number(numberMatch[0]);

    const lowerInput = inputText.toLowerCase();
    const isIncome = lowerInput.includes('орлого') || lowerInput.includes('цалин') || lowerInput.includes('шилжүүлэг ирлээ');
    
    // Attempt rudimentary categorization
    let cat = isIncome ? 'Орлого' : 'Бусад';
    if (!isIncome) {
      if (lowerInput.includes('хоол') || lowerInput.includes('kfc') || lowerInput.includes('cu') || lowerInput.includes('gs25') || lowerInput.includes('ресторан')) cat = 'Хоол';
      else if (lowerInput.includes('автобус') || lowerInput.includes('такси') || lowerInput.includes('уба') || lowerInput.includes('бензин')) cat = 'Унаа';
      else if (lowerInput.includes('дэлгүүр') || lowerInput.includes('супермаркет') || lowerInput.includes('хувцас')) cat = 'Дэлгүүр';
    }

    const merchantStr = inputText.replace(/\d+/g, '').replace(/,/g, '').trim() || 'Тодорхойгүй';

    addTransaction({
      type: isIncome ? 'income' : 'expense',
      merchant: merchantStr,
      category: cat,
      amount: amount || 10000,
      date: new Date().toISOString().split('T')[0],
      method: method
    });

    setSmartInput('');
    setActiveTab('all');
  };

  
  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] font-heading">{t('transactions')}</h1>
          <p className="text-[var(--text-tertiary)] mt-1">Орлого болон зарлагын дэлгэрэнгүй жагсаалт.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setActiveTab('manual')}>{t('manualAdd')}</Button>
          <Button onClick={() => setActiveTab('ai')}>
            <Sparkles className="w-4 h-4 mr-2" /> AI {t('smartAdd')}
          </Button>
        </div>
      </div>

      {activeTab === 'ai' && (
        <Card className="border-indigo-500 bg-indigo-500/10">
          <CardHeader>
            <CardTitle className="text-indigo-400 flex items-center">
              <Bot className="w-5 h-5 mr-2 text-indigo-400" />
              {t('aiAssistant')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form className="flex gap-3" onSubmit={handleSmartAdd}>
              <Input 
                className="bg-white text-gray-900"
                placeholder="Жнь: Автобус 500" 
                value={smartInput}
                onChange={(e) => setSmartInput(e.target.value)}
                autoFocus
              />
              <Button type="submit">+</Button>
            </form>
          </CardContent>
        </Card>
      )}

      {activeTab === 'manual' && (
        <Card className="border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <CardHeader>
            <CardTitle className="text-[var(--text-primary)]">{t('manualAdd')}</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleManualAdd}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">{t('merchant')}</label>
                  <Input name="merchant" className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" placeholder="" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">{t('amount')}</label>
                  <Input name="amount" type="number" className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" placeholder="" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">{t('category')}</label>
                  <select name="category" className="w-full bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] rounded-lg px-3 py-2 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="Хоол">{t('food')}</option>
                    <option value="Унаа">{t('transport')}</option>
                    <option value="Дэлгүүр">{t('shopping')}</option>
                    <option value="income">{t('income')}</option>
                    <option value="Бусад">{t('other')}</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">{t('method')}</label>
                  <select name="method" className="w-full bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] rounded-lg px-3 py-2 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="Карт">Карт</option>
                    <option value="Бэлэн">Бэлэн</option>
                    <option value="Данс">Данс</option>
                    <option value="QPay">QPay</option>
                    <option value="Бусад">Бусад</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">{t('date')}</label>
                  <Input name="date" type="date" className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" required />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setActiveTab('all')}>{t('cancel')}</Button>
                <Button type="submit">{t('save')}</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {activeTab === 'edit' && editingTx && (
        <Card className="border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <CardHeader>
            <CardTitle className="text-[var(--text-primary)]">{t('edit')}</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleEdit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">{t('merchant')}</label>
                  <Input name="merchant" defaultValue={editingTx.merchant} className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">{t('amount')}</label>
                  <Input name="amount" type="number" defaultValue={editingTx.amount} className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">{t('category')}</label>
                  <select name="category" defaultValue={editingTx.category === 'Орлого' ? 'income' : editingTx.category} className="w-full bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] rounded-lg px-3 py-2 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="Хоол">{t('food')}</option>
                    <option value="Унаа">{t('transport')}</option>
                    <option value="Дэлгүүр">{t('shopping')}</option>
                    <option value="income">{t('income')}</option>
                    <option value="Бусад">{t('other')}</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">{t('method')}</label>
                  <select name="method" defaultValue={editingTx.method} className="w-full bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] rounded-lg px-3 py-2 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="Карт">Карт</option>
                    <option value="Бэлэн">Бэлэн</option>
                    <option value="Данс">Данс</option>
                    <option value="QPay">QPay</option>
                    <option value="Бусад">Бусад</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">{t('date')}</label>
                  <Input name="date" type="date" defaultValue={editingTx.date} className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" required />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="outline" onClick={() => { setEditingTx(null); setActiveTab('all'); }}>{t('cancel')}</Button>
                <Button type="submit">{t('save')}</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <Input 
          placeholder={t('searchPlaceholder')} 
          icon={<Search className="w-4 h-4" />}
        />
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-[var(--text-tertiary)] uppercase bg-[var(--bg-surface)] border-b border-[var(--border-subtle)]">
              <tr>
                <th className="px-6 py-4 font-medium">{t('merchant')} / {t('date')}</th>
                <th className="px-6 py-4 font-medium">{t('category')}</th>
                <th className="px-6 py-4 font-medium">{t('method')}</th>
                <th className="px-6 py-4 font-medium text-right">{t('amount')}</th>
                <th className="px-6 py-4 font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27272a]">
              {transactions.map(tx => (
                <tr key={tx.id} className="hover:bg-[var(--bg-surface-hover)] transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-[var(--text-primary)]">{tx.merchant}</div>
                    <div className="text-[var(--text-tertiary)]">{tx.date}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--bg-surface-hover)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                      {tx.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[var(--text-tertiary)]">{tx.method}</td>
                  <td className={`px-6 py-4 text-right font-semibold ${tx.type === 'income' ? 'text-emerald-400' : 'text-[var(--text-primary)]'}`}>
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm" onClick={() => startEditing(tx)} className="h-8 text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10">{t('edit')}</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
