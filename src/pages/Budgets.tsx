import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Plus, Target, AlertTriangle } from 'lucide-react';
import { Input } from '@/components/ui/Input';

const INITIAL_BUDGETS = [
  { id: 1, category: 'Хоол', limit: 800000, spent: 650000, color: '#6366f1' },
  { id: 2, category: 'Унаа', limit: 300000, spent: 250000, color: '#8b5cf6' },
  { id: 3, category: 'Үзвэр үйлчилгээ', limit: 200000, spent: 180000, color: '#ec4899' },
  { id: 4, category: 'Хүнс', limit: 500000, spent: 200000, color: '#14b8a6' },
];

const formatCurrency = (val: number) => new Intl.NumberFormat('mn-MN', { style: 'currency', currency: 'MNT', maximumFractionDigits: 0 }).format(val);

export default function Budgets() {
  const [budgets, setBudgets] = useState(INITIAL_BUDGETS);
  const [isAdding, setIsAdding] = useState(false);

  const handleAddSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newBudget = {
      id: Date.now(),
      category: formData.get('category') as string,
      limit: Number(formData.get('limit')),
      spent: 0,
      color: '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0') // random color
    };
    setBudgets([newBudget, ...budgets]);
    setIsAdding(false);
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] font-heading">Төсөв</h1>
          <p className="text-[var(--text-tertiary)] mt-1">Сарын зардлын хязгаарлалтыг хянах, удирдах.</p>
        </div>
        <Button onClick={() => setIsAdding(!isAdding)}>
          <Plus className="w-4 h-4 mr-2" /> Төсөв батлах
        </Button>
      </div>

      {isAdding && (
        <Card className="border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <CardHeader>
            <CardTitle className="text-[var(--text-primary)]">Шинэ төсөв батлах</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleAddSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Ангилал</label>
                  <Input name="category" className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" placeholder="Жнь: Хувцас" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Хязгаар (₮)</label>
                  <Input name="limit" type="number" className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" placeholder="Жнь: 200000" required />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>Болих</Button>
                <Button type="submit">Хадгалах</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {budgets.map(budget => {
          const percentage = Math.min((budget.spent / budget.limit) * 100, 100);
          const isWarning = percentage > 85;
          const isDanger = percentage >= 100;

          return (
            <Card key={budget.id}>
              <CardContent className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: budget.color }} />
                    <h3 className="font-semibold text-[var(--text-primary)]">{budget.category}</h3>
                  </div>
                  {isWarning && !isDanger && (
                    <span className="flex items-center text-xs font-semibold text-amber-400 bg-amber-500/10 px-2 py-1 rounded-full">
                      <AlertTriangle className="w-3 h-3 mr-1" /> Хязгаарт дөхсөн
                    </span>
                  )}
                  {isDanger && (
                    <span className="flex items-center text-xs font-semibold text-rose-400 bg-rose-500/10 px-2 py-1 rounded-full">
                       <AlertTriangle className="w-3 h-3 mr-1" /> Хэтэрсэн
                    </span>
                  )}
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="text-xs text-[var(--text-tertiary)] font-medium uppercase tracking-wider block mb-1">Зарцуулсан</span>
                      <span className={`text-xl font-bold ${isDanger ? 'text-rose-400' : 'text-[var(--text-primary)]'}`}>
                        {formatCurrency(budget.spent)}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-[var(--text-tertiary)] font-medium uppercase tracking-wider block mb-1">Төсөв</span>
                      <span className="text-sm font-semibold text-[var(--text-tertiary)]">
                        {formatCurrency(budget.limit)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="h-2.5 w-full bg-[var(--bg-surface-hover)] rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${
                      isDanger ? 'bg-rose-500' : isWarning ? 'bg-amber-500' : 'bg-indigo-500'
                    }`} 
                    style={{ width: `${percentage}%` }} 
                  />
                </div>
                
                <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] flex justify-between text-sm">
                  <span className="text-[var(--text-tertiary)]">Үлдсэн</span>
                  <span className={`font-semibold ${isDanger ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {formatCurrency(Math.max(budget.limit - budget.spent, 0))}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
