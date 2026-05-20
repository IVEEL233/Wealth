import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useFinance } from '@/context/FinanceContext';
import { Globe, DollarSign } from 'lucide-react';

export default function SetupPage() {
  const { updateProfile, t, profile } = useFinance();
  const navigate = useNavigate();
  const [lang, setLang] = useState(profile.language || 'mn');
  const [curr, setCurr] = useState(profile.currency || 'MNT');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ language: lang, currency: curr });
    localStorage.setItem('setupCompleted', 'true');
    navigate('/dashboard');
  };

  const handleLangChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const defaultCurr = e.target.value === 'en' ? 'USD' : 'MNT';
    setLang(e.target.value);
    setCurr(defaultCurr);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center -mt-10">
      <Card className="w-full max-w-md border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-[var(--text-primary)]">Тавтай морил / Welcome</CardTitle>
          <CardDescription>
            Эхлэхээс өмнө хэл болон мөнгөн тэмдэгтээ сонгоно уу.<br/>
            Please select your language and currency to begin.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-[var(--text-secondary)] flex items-center gap-2">
                <Globe className="w-4 h-4 text-indigo-400" />
                Хэл / Language
              </label>
              <select 
                value={lang} 
                onChange={handleLangChange}
                className="w-full bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] rounded-lg px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow"
              >
                <option value="mn">Монгол</option>
                <option value="en">English</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-[var(--text-secondary)] flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-emerald-400" />
                Мөнгөн тэмдэгт / Currency
              </label>
              <select 
                value={curr}
                onChange={(e) => setCurr(e.target.value)}
                className="w-full bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] rounded-lg px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow"
              >
                <option value="MNT">MNT (₮)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
              </select>
            </div>

            <Button type="submit" className="w-full py-6 text-lg font-bold shadow-lg shadow-indigo-500/25">
              {lang === 'en' ? 'Continue' : 'Үргэлжлүүлэх'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
