import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Plus, Coffee, Car, Home, Music, Tag, ArrowLeft, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { useFinance } from '@/context/FinanceContext';

export default function Categories() {
  const { categories, addCategory, transactions, addTransaction, formatCurrency } = useFinance();
  const [isAdding, setIsAdding] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<any>(null);

  const handleAddSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    addCategory({
      name: formData.get('name') as string,
      type: formData.get('type') as string,
      icon: Tag,
      color: '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0') // random color
    });
    setIsAdding(false);
  };

  const handleAddTx = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    addTransaction({
      type: selectedCategory.type === 'орлого' ? 'income' : 'expense',
      merchant: formData.get('merchant') as string,
      category: selectedCategory.name,
      amount: Number(formData.get('amount')),
      date: new Date().toISOString().split('T')[0],
      method: 'Карт'
    });
    setIsAdding(false);
  };

  if (selectedCategory) {
    // Determine which txs belong to this category
    const catTxs = transactions.filter(t => t.category.toLowerCase() === selectedCategory.name.toLowerCase());
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => setSelectedCategory(null)} className="px-2">
              <ArrowLeft className="w-5 h-5 mr-1" /> Буцах
            </Button>
            <div className="flex items-center gap-3">
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg"
                style={{ backgroundColor: `${selectedCategory.color}25`, color: selectedCategory.color, border: `1px solid ${selectedCategory.color}30` }}
              >
                <selectedCategory.icon className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-0.5">{selectedCategory.name}</h1>
                <p className="text-xs text-[var(--text-tertiary)] font-medium uppercase tracking-wider flex items-center gap-1">
                  Ангилал: <span style={{ color: selectedCategory.color }}>{selectedCategory.type}</span>
                </p>
              </div>
            </div>
          </div>
          <Button onClick={() => setIsAdding(!isAdding)} style={{ backgroundColor: selectedCategory.color, color: '#fff' }} className="hover:opacity-90">
            <Plus className="w-4 h-4 mr-2" /> Гүйлгээ нэмэх
          </Button>
        </div>

        {isAdding && (
          <Card className="border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <CardHeader>
              <CardTitle className="text-[var(--text-primary)]">Шинэ гүйлгээ нэмэх ({selectedCategory.name})</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={handleAddTx}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[var(--text-secondary)]">Утга</label>
                    <Input name="merchant" className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" placeholder="Жнь: Хүнсний дэлгүүр" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-[var(--text-secondary)]">Дүн (₮)</label>
                    <Input name="amount" type="number" className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" placeholder="Жнь: 15000" required />
                  </div>
                </div>
                <div className="flex justify-end gap-2 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>Болих</Button>
                  <Button type="submit" style={{ backgroundColor: selectedCategory.color, color: '#fff' }}>Хадгалах</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        <Card className="border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <CardHeader>
            <CardTitle className="text-[var(--text-primary)]">Сүүлийн гүйлгээнүүд</CardTitle>
          </CardHeader>
          <CardContent>
            {catTxs.length === 0 ? (
              <div className="text-center py-12 text-[var(--text-tertiary)]">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: `${selectedCategory.color}15`, color: selectedCategory.color }}>
                  <Tag className="w-8 h-8" />
                </div>
                <p>Одоогоор энэ ангилалд гүйлгээ хийгдээгүй байна.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {catTxs.map(tx => (
                  <div key={tx.id} className="flex justify-between items-center p-4 bg-[var(--bg-surface-hover)] hover:bg-[var(--bg-surface-active)] transition-colors rounded-xl border border-[var(--border-subtle)] group relative overflow-hidden">
                    <div className="absolute left-0 top-0 w-1 h-full opacity-0 group-hover:opacity-100 transition-opacity" style={{ backgroundColor: selectedCategory.color }} />
                    <div>
                      <div className="font-semibold text-[var(--text-primary)] text-base">{tx.merchant}</div>
                      <div className="text-xs text-[var(--text-tertiary)] font-medium">{tx.date}</div>
                    </div>
                    <div className={`font-bold text-lg flex items-center gap-1 ${selectedCategory.type === 'орлого' ? 'text-emerald-400' : 'text-[var(--text-primary)]'}`}>
                      {selectedCategory.type === 'орлого' ? <ArrowUpRight className="w-4 h-4 text-emerald-400" /> : <ArrowDownRight className="w-4 h-4 text-rose-400 opacity-50" />}
                      {formatCurrency(tx.amount)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">Ангилал</h1>
          <p className="text-[var(--text-tertiary)]">Зардлаа цэгцтэйхэн ангилж, зохион байгуулах.</p>
        </div>
        <Button onClick={() => setIsAdding(!isAdding)}>
          <Plus className="w-4 h-4 mr-2" /> Ангилал нэмэх
        </Button>
      </div>

      {isAdding && (
        <Card className="border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <CardHeader>
            <CardTitle className="text-[var(--text-primary)]">Шинэ ангилал нэмэх</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleAddSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Нэр</label>
                  <Input name="name" className="bg-[var(--bg-surface-hover)] border-[var(--border-subtle)] text-[var(--text-primary)]" placeholder="Жнь: Боловсрол" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">Төрөл</label>
                  <select name="type" className="w-full bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] rounded-lg px-3 py-2 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="зарлага">Зарлага</option>
                    <option value="орлого">Орлого</option>
                  </select>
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

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {categories.map(cat => (
          <Card 
            key={cat.id} 
            className="hover:shadow-lg transition-all cursor-pointer group hover:-translate-y-1 relative overflow-hidden"
            onClick={() => {
              setSelectedCategory(cat);
              setIsAdding(false);
            }}
            style={{ borderBottom: `2px solid ${cat.color}40` }}
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300" style={{ backgroundColor: cat.color }} />
            <div className="absolute top-0 right-0 w-16 h-16 -mr-8 -mt-8 rounded-full opacity-20" style={{ backgroundColor: cat.color }} />
            <CardContent className="p-6 flex flex-col items-center justify-center text-center relative z-10">
              <div 
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 shadow-md"
                style={{ backgroundColor: `${cat.color}20`, color: cat.color, border: `1px solid ${cat.color}30` }}
              >
                <cat.icon className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-[var(--text-primary)] text-lg tracking-tight mb-1">{cat.name}</h3>
              <p className="text-[10px] text-[var(--text-tertiary)] font-bold uppercase tracking-widest">{cat.type}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
