import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Plus, Wallet, TrendingUp, RefreshCw, Briefcase, Zap, Star, Edit, CheckCircle2, Calendar } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { useFinance } from '@/context/FinanceContext';

const INITIAL_SOURCES = [
  { id: 1, name: 'Цалин', type: 'Цалин', frequency: 'Сар бүр', expected: 3000000, active: true, color: '#10b981', scheduledDay: 25, lastReceivedDate: '' },
  { id: 2, name: 'Чөлөөт ажил', type: 'Хувиараа', frequency: 'Тогтмол бус', expected: 500000, active: true, color: '#8b5cf6', scheduledDay: null, lastReceivedDate: '2026-05-12' },
  { id: 3, name: 'Байрны түрээс', type: 'Идэвхгүй орлого', frequency: 'Сар бүр', expected: 1200000, active: true, color: '#3b82f6', scheduledDay: 5, lastReceivedDate: '2026-05-05' },
];

export default function IncomeSources() {
  const { addTransaction, formatCurrency } = useFinance();
  const [sources, setSources] = useState(() => {
    const saved = localStorage.getItem('wealth_income_sources');
    return saved ? JSON.parse(saved) : INITIAL_SOURCES;
  });
  
  useEffect(() => {
    localStorage.setItem('wealth_income_sources', JSON.stringify(sources));
  }, [sources]);

  const [isAdding, setIsAdding] = useState(false);
  const [editingSource, setEditingSource] = useState<any>(null);
  const [receivingSource, setReceivingSource] = useState<any>(null);

  const handleAddSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newSource = {
      id: Date.now(),
      name: formData.get('name') as string,
      type: formData.get('type') as string,
      frequency: formData.get('frequency') as string,
      expected: Number(formData.get('expected')),
      scheduledDay: formData.get('scheduledDay') ? Number(formData.get('scheduledDay')) : null,
      active: true,
      color: '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0'),
      lastReceivedDate: ''
    };
    setSources([newSource, ...sources]);
    setIsAdding(false);
  };

  const handleEditSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setSources(sources.map((s: any) => s.id === editingSource.id ? {
      ...s,
      name: formData.get('name') as string,
      type: formData.get('type') as string,
      frequency: formData.get('frequency') as string,
      expected: Number(formData.get('expected')),
      scheduledDay: formData.get('scheduledDay') ? Number(formData.get('scheduledDay')) : null,
      active: formData.get('active') === 'true'
    } : s));
    setEditingSource(null);
  };

  const handleReceiveSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const amount = Number(formData.get('amount'));
    const date = formData.get('date') as string;
    const method = formData.get('method') as string;

    addTransaction({
      type: 'income',
      merchant: receivingSource.name,
      category: 'Орлого',
      amount: amount,
      date: date,
      method: method
    });

    setSources(sources.map((s: any) => s.id === receivingSource.id ? {
      ...s,
      lastReceivedDate: date
    } : s));

    setReceivingSource(null);
  };

  const checkIsReceivedThisMonth = (lastStr: string) => {
    if (!lastStr) return false;
    const lastDate = new Date(lastStr);
    const today = new Date();
    return lastDate.getMonth() === today.getMonth() && lastDate.getFullYear() === today.getFullYear();
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] font-heading">Орлогын эх үүсвэр</h1>
          <p className="text-[var(--text-tertiary)] mt-1">Орлогоо төлөвлөх, хүлээн авах, бүртгэх.</p>
        </div>
        <Button onClick={() => { setIsAdding(true); setEditingSource(null); setReceivingSource(null); }}>
          <Plus className="w-4 h-4 mr-2" /> Эх үүсвэр нэмэх
        </Button>
      </div>

      {isAdding && !editingSource && !receivingSource && (
        <Card className="border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <CardHeader>
            <CardTitle className="text-[var(--text-primary)]">Шинэ орлогын эх үүсвэр нэмэх</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleAddSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Нэр</label>
                  <Input name="name" className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" placeholder="Жнь: Ногдол ашиг" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Төрөл</label>
                  <Input name="type" className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" placeholder="Жнь: Хөрөнгө оруулалт" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Давтамж</label>
                  <select name="frequency" className="w-full bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] rounded-lg px-3 py-2 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="Сар бүр">Сар бүр</option>
                    <option value="Тогтмол бус">Тогтмол бус</option>
                    <option value="Жил бүр">Жил бүр</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Хүлээгдэж буй дүн (₮)</label>
                  <Input name="expected" type="number" className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" placeholder="Жнь: 500000" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Сард буух өдөр (1-31)</label>
                  <Input name="scheduledDay" type="number" min="1" max="31" className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" placeholder="Тогтмол бол өдөр бичнэ үү" />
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

      {editingSource && !receivingSource && (
        <Card className="border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <CardHeader>
            <CardTitle className="text-[var(--text-primary)]">Орлогын эх үүсвэр засах</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleEditSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Нэр</label>
                  <Input name="name" defaultValue={editingSource.name} className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Төрөл</label>
                  <Input name="type" defaultValue={editingSource.type} className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Давтамж</label>
                  <select name="frequency" defaultValue={editingSource.frequency} className="w-full bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] rounded-lg px-3 py-2 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="Сар бүр">Сар бүр</option>
                    <option value="Тогтмол бус">Тогтмол бус</option>
                    <option value="Жил бүр">Жил бүр</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Хүлээгдэж буй дүн (₮)</label>
                  <Input name="expected" type="number" defaultValue={editingSource.expected} className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Сард буух өдөр (1-31)</label>
                  <Input name="scheduledDay" type="number" min="1" max="31" defaultValue={editingSource.scheduledDay || ''} className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" placeholder="Тогтмол бол өдөр бичнэ үү" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Төлөв</label>
                  <select name="active" defaultValue={editingSource.active ? 'true' : 'false'} className="w-full bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] rounded-lg px-3 py-2 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="true">Идэвхтэй</option>
                    <option value="false">Идэвхгүй</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setEditingSource(null)}>Болих</Button>
                <Button type="submit">Хадгалах</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {receivingSource && (
        <Card className="border-emerald-500/50 bg-[var(--bg-surface)] border-2 shadow-emerald-500/10 shadow-xl">
          <CardHeader>
            <CardTitle className="text-[var(--text-primary)] flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              Орлого хүлээж авах
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleReceiveSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Орлогын хэмжээ (₮)</label>
                  <Input name="amount" type="number" defaultValue={receivingSource.expected} className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Огноо</label>
                  <Input name="date" type="date" defaultValue={new Date().toISOString().split('T')[0]} className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Хүлээж авсан данс/хэрэгсэл</label>
                  <select name="method" className="w-full bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] rounded-lg px-3 py-2 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-emerald-500">
                    <option value="Данс">Данс</option>
                    <option value="Карт">Карт</option>
                    <option value="Бэлэн">Бэлэн</option>
                    <option value="QPay">QPay</option>
                  </select>
                </div>
              </div>
              <p className="text-xs text-[var(--text-tertiary)]">Энэ үйлдлийг хийснээр гүйлгээний түүх рүү орлого автоматаар нэмэгдэнэ.</p>
              <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setReceivingSource(null)}>Болих</Button>
                <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-[var(--text-primary)]">Орлого хүлээж авах</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sources.map((source: any) => {
          let Icon = Wallet;
          if (source.type === 'Цалин' || source.type.toLowerCase().includes('salary')) Icon = Briefcase;
          else if (source.type.includes('Идэвхгүй')) Icon = Zap;
          else if (source.type.includes('Хувиараа')) Icon = Star;
          
          const isReceivedThisMonth = checkIsReceivedThisMonth(source.lastReceivedDate);

          return (
            <Card key={source.id} className="relative overflow-hidden group border-[var(--border-subtle)]">
              <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: source.color }} />
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div 
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110"
                    style={{ backgroundColor: `${source.color}20`, color: source.color }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${source.active ? 'bg-indigo-500/10 text-indigo-400' : 'bg-[var(--bg-surface-hover)] text-[var(--text-tertiary)]'}`}>
                      {source.active ? 'Идэвхтэй' : 'Идэвхгүй'}
                    </span>
                    {source.active && (
                      <span className={`flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold uppercase rounded-full tracking-wider ${isReceivedThisMonth ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-orange-500/10 text-orange-400 border border-orange-500/20'}`}>
                        {isReceivedThisMonth ? <CheckCircle2 className="w-3 h-3" /> : <RefreshCw className="w-3 h-3" />}
                        {isReceivedThisMonth ? 'Орсон' : 'Хүлээгдэж буй'}
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: source.color }} />
                  <h3 className="font-bold text-lg text-[var(--text-primary)]">{source.name}</h3>
                </div>
                
                <div className="text-sm text-[var(--text-tertiary)] mb-5 flex items-center gap-2">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] shadow-sm text-xs font-medium">{source.type}</span>
                </div>
                
                <div className="space-y-3 pt-4 border-t border-[var(--border-subtle)]">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-[var(--text-tertiary)] flex items-center"><Calendar className="w-3.5 h-3.5 mr-1.5" /> Давтамж</span>
                    <span className="font-medium text-[var(--text-primary)]">{source.frequency} {source.scheduledDay && `(Сар бүрийн ${source.scheduledDay})`}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-[var(--text-tertiary)] flex items-center"><TrendingUp className="w-3.5 h-3.5 mr-1.5" /> Дүн</span>
                    <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">{formatCurrency(source.expected)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-6 pt-4 border-t border-[var(--border-subtle)]">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 border-[var(--border-subtle)] hover:bg-[var(--bg-surface-hover)] text-[var(--text-secondary)]"
                    onClick={() => { 
                      setEditingSource(source); 
                      setIsAdding(false); 
                      setReceivingSource(null); 
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    <Edit className="w-4 h-4 mr-2" /> Засах
                  </Button>
                  <Button 
                    size="sm" 
                    className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-[var(--text-primary)] shadow-lg shadow-emerald-500/20"
                    onClick={() => { 
                      setReceivingSource(source); 
                      setEditingSource(null); 
                      setIsAdding(false); 
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    <CheckCircle2 className="w-4 h-4 mr-2" /> Хүлээн авах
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
