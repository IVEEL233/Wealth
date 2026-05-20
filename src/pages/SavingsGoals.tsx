import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Target, Plus, Flag, Trophy, Gift, Plane, Settings, CheckCircle } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { useFinance } from '@/context/FinanceContext';

const INITIAL_GOALS = [
  { id: 1, name: 'MacBook Pro M3', target: 5000000, current: 3000000, deadline: '2026-10-01', color: '#c084fc', allocationType: 'percentage', allocationValue: 10 },
  { id: 2, name: 'Япон аялал', target: 4500000, current: 1500000, deadline: '2026-12-15', color: '#60a5fa', allocationType: 'fixed', allocationValue: 100000 },
  { id: 3, name: 'Яаралтай тусламжийн сан', target: 10000000, current: 8500000, deadline: '2026-08-01', color: '#f472b6', allocationType: 'percentage', allocationValue: 5 },
];

export default function SavingsGoals() {
  const { transactions, formatCurrency } = useFinance();
  
  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem('wealth_savings_goals');
    return saved ? JSON.parse(saved) : INITIAL_GOALS;
  });
  
  useEffect(() => {
    localStorage.setItem('wealth_savings_goals', JSON.stringify(goals));
  }, [goals]);

  const [isAdding, setIsAdding] = useState(false);
  const [editingGoal, setEditingGoal] = useState<any>(null);
  const [fundingGoal, setFundingGoal] = useState<any>(null);

  // Calculate current month's income
  const currentMonthIncome = transactions.reduce((acc, tx) => {
    const txDate = new Date(tx.date);
    const today = new Date();
    if (tx.type === 'income' && txDate.getMonth() === today.getMonth() && txDate.getFullYear() === today.getFullYear()) {
      return acc + tx.amount;
    }
    return acc;
  }, 0);

  const handleAddSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newGoal = {
      id: Date.now(),
      name: formData.get('name') as string,
      target: Number(formData.get('target')),
      current: 0,
      deadline: formData.get('deadline') as string,
      color: '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0'),
      allocationType: 'none',
      allocationValue: 0
    };
    setGoals([newGoal, ...goals]);
    setIsAdding(false);
  };

  const handleEditSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setGoals(goals.map((g: any) => g.id === editingGoal.id ? {
      ...g,
      name: formData.get('name') as string,
      target: Number(formData.get('target')),
      deadline: formData.get('deadline') as string,
      allocationType: formData.get('allocationType') as string,
      allocationValue: Number(formData.get('allocationValue')) || 0
    } : g));
    setEditingGoal(null);
  };

  const handleFundSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const amount = Number(formData.get('amount'));
    
    setGoals(goals.map((g: any) => g.id === fundingGoal.id ? {
      ...g,
      current: g.current + amount
    } : g));
    setFundingGoal(null);
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] font-heading">Хадгаламж</h1>
          <p className="text-[var(--text-tertiary)] mt-1">Ирээдүйгээ төлөвлөж, явцаа автоматаар хянах.</p>
        </div>
        <Button onClick={() => { setIsAdding(true); setEditingGoal(null); setFundingGoal(null); }}>
          <Plus className="w-4 h-4 mr-2" /> Зорилго нэмэх
        </Button>
      </div>

      <Card className="border-[var(--border-subtle)] bg-[var(--bg-surface)] mb-6 shadow-xl shadow-indigo-500/5">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[var(--text-tertiary)] uppercase tracking-wider mb-1">Энэ сарын нийт орлого</p>
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
                {formatCurrency(currentMonthIncome)}
              </h2>
            </div>
            <div className="text-sm text-[var(--text-tertiary)] max-w-sm">
              Та энэ сарын орлогоосоо хадгаламжийн зорилгууд руугаа мөнгө хуваарилж хийх боломжтой.
            </div>
          </div>
        </CardContent>
      </Card>

      {isAdding && !editingGoal && !fundingGoal && (
        <Card className="border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <CardHeader>
            <CardTitle className="text-[var(--text-primary)]">Шинэ зорилго нэмэх</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleAddSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Зорилго</label>
                  <Input name="name" className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" placeholder="Жнь: Шинэ машин" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Зорилтот дүн (₮)</label>
                  <Input name="target" type="number" className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" placeholder="Жнь: 5000000" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Хугацаа</label>
                  <Input name="deadline" type="date" className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" required />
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

      {editingGoal && !fundingGoal && (
        <Card className="border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <CardHeader>
            <CardTitle className="text-[var(--text-primary)]">Зорилго засах / Тохируулах</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleEditSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Зорилго</label>
                  <Input name="name" defaultValue={editingGoal.name} className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Зорилтот дүн (₮)</label>
                  <Input name="target" type="number" defaultValue={editingGoal.target} className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Хугацаа</label>
                  <Input name="deadline" type="date" defaultValue={editingGoal.deadline} className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" required />
                </div>
                
                <div className="space-y-2 lg:col-span-3 pt-4 border-t border-[var(--border-subtle)]">
                  <h4 className="text-sm font-medium text-[var(--text-primary)] mb-2">Орлогын хуваарилалт</h4>
                  <p className="text-xs text-[var(--text-tertiary)] mb-4">Сар бүрийн нийт орлогоос үүн рүү хийх мөнгийг тооцоолох тохиргоо.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[var(--text-secondary)]">Төрөл</label>
                      <select name="allocationType" defaultValue={editingGoal.allocationType || 'none'} className="w-full bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] rounded-lg px-3 py-2 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-indigo-500">
                        <option value="none">Тохируулаагүй</option>
                        <option value="percentage">Хувиар (Орлогын %)</option>
                        <option value="fixed">Гүйцэт дүнгээр (₮)</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-[var(--text-secondary)]">Утга (% эсвэл ₮)</label>
                      <Input name="allocationValue" type="number" defaultValue={editingGoal.allocationValue || 0} className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setEditingGoal(null)}>Болих</Button>
                <Button type="submit">Хадгалах</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {fundingGoal && (
        <Card className="border-emerald-500/50 bg-[var(--bg-surface)] border-2 shadow-emerald-500/10 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 pt-2 opacity-5 pointer-events-none">
            <Target className="w-48 h-48" />
          </div>
          <CardHeader>
            <CardTitle className="text-[var(--text-primary)] flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-400" />
              Хадгаламжиндаа мөнгө нэмэх
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4 relative z-10" onSubmit={handleFundSubmit}>
              <div className="mb-4">
                <h3 className="font-bold text-lg text-[var(--text-primary)] mb-1" style={{ color: fundingGoal.color }}>{fundingGoal.name}</h3>
                <p className="text-sm text-[var(--text-tertiary)]">
                  Сарын орлого: <span className="font-semibold text-[var(--text-primary)]">{formatCurrency(currentMonthIncome)}</span>
                </p>
                {fundingGoal.allocationType === 'percentage' && (
                  <p className="text-sm text-[var(--text-tertiary)]">
                    Тохируулсан хувь: <span className="font-semibold text-emerald-400">{fundingGoal.allocationValue}%</span> 
                    (Орлогын {formatCurrency((currentMonthIncome * fundingGoal.allocationValue) / 100)})
                  </p>
                )}
                {fundingGoal.allocationType === 'fixed' && (
                  <p className="text-sm text-[var(--text-tertiary)]">
                    Тохируулсан дүн: <span className="font-semibold text-emerald-400">{formatCurrency(fundingGoal.allocationValue)}</span>
                  </p>
                )}
              </div>
              <div className="space-y-2 max-w-sm">
                <label className="text-sm font-medium text-[var(--text-secondary)]">Нэмэх дүн (₮)</label>
                <Input 
                  name="amount" 
                  type="number" 
                  defaultValue={
                    fundingGoal.allocationType === 'percentage' ? (currentMonthIncome * fundingGoal.allocationValue) / 100 :
                    fundingGoal.allocationType === 'fixed' ? fundingGoal.allocationValue : 0
                  } 
                  className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)] text-lg font-semibold" 
                  required 
                />
              </div>
              <div className="flex justify-start gap-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setFundingGoal(null)}>Болих</Button>
                <Button type="submit" className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-[var(--text-primary)] shadow-lg shadow-emerald-500/20">
                  Мөнгө нэмэх
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.map(goal => {
          const progress = Math.min((goal.current / goal.target) * 100, 100);
          const remainingAmount = goal.target - goal.current;
          
          let Icon = Target;
          const lowerName = goal.name.toLowerCase();
          if (lowerName.includes('аялал') || lowerName.includes('airplane') || lowerName.includes('нислэг')) Icon = Plane;
          else if (lowerName.includes('сан')) Icon = Trophy;
          else if (lowerName.includes('бэлэг') || lowerName.includes('шинэ')) Icon = Gift;
          else Icon = Flag;
          
          return (
            <Card key={goal.id} className="flex flex-col relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full" style={{ backgroundColor: goal.color }} />
              <CardContent className="p-6 flex-1 flex flex-col pl-8">
                <div 
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 shadow-lg"
                  style={{ backgroundColor: `${goal.color}20`, color: goal.color }}
                >
                  <Icon className="w-6 h-6" />
                </div>
                
                <h3 className="font-bold text-xl text-[var(--text-primary)] mb-1" style={{ color: goal.color }}>{goal.name}</h3>
                <p className="text-sm text-[var(--text-tertiary)] mb-6 font-medium">Зорилго: <span className="text-[var(--text-secondary)]">{formatCurrency(goal.target)}</span></p>
                
                <div className="mt-auto space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2 items-end">
                      <div>
                        <span className="text-[10px] text-[var(--text-tertiary)] uppercase font-bold tracking-wider block">Цуглуулсан</span>
                        <span className="font-bold text-[var(--text-primary)] text-lg">{formatCurrency(goal.current)}</span>
                      </div>
                      <span className="font-bold text-lg" style={{ color: goal.color }}>{Math.round(progress)}%</span>
                    </div>
                    <div className="h-2.5 w-full bg-[var(--bg-surface-hover)] rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${progress}%`, backgroundColor: goal.color }} />
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-[var(--border-subtle)] flex justify-between text-sm">
                    <span className="text-[var(--text-tertiary)]">Үлдсэн</span>
                    <span className="font-semibold text-[var(--text-primary)]">{formatCurrency(remainingAmount)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[var(--text-tertiary)]">Хугацаа</span>
                    <span className="font-semibold text-[var(--text-primary)]">{goal.deadline}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-6 pt-4 border-t border-[var(--border-subtle)]">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 border-[var(--border-subtle)] hover:bg-[var(--bg-surface-hover)] text-[var(--text-secondary)]"
                    onClick={() => { 
                      setEditingGoal(goal); 
                      setIsAdding(false); 
                      setFundingGoal(null);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    <Settings className="w-4 h-4 mr-2" /> Тохируулах
                  </Button>
                  <Button 
                    size="sm" 
                    className="flex-1 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-[var(--text-primary)] shadow-lg shadow-indigo-500/20"
                    onClick={() => { 
                      setFundingGoal(goal); 
                      setEditingGoal(null); 
                      setIsAdding(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    <Plus className="w-4 h-4 mr-2" /> Нэмэх
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
