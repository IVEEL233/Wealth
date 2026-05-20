import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Wallet, 
  PiggyBank, 
  TrendingUp, 
  TrendingDown,
  Bot
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { useFinance } from '@/context/FinanceContext';

const MOCK_DATA = {
  spendingTrend: [
    { name: '1-р сар', income: 3000000, expense: 2100000 },
    { name: '2-р сар', income: 3100000, expense: 1950000 },
    { name: '3-р сар', income: 3100000, expense: 2200000 },
    { name: '4-р сар', income: 3500000, expense: 1800000 },
    { name: '5-р сар', income: 3200000, expense: 1850000 }
  ],
  categorySpending: [
    { name: 'Хоол', value: 650000, color: '#3b82f6' },
    { name: 'Унаа', value: 250000, color: '#10b981' },
    { name: 'Түрээс', value: 500000, color: '#6366f1' },
    { name: 'Үзвэр үйлчилгээ', value: 300000, color: '#f43f5e' },
    { name: 'Бусад', value: 150000, color: '#f59e0b' }
  ]
};

export default function Dashboard() {
  const { transactions, formatCurrency, t, profile } = useFinance();

  // Compute stats from context
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
  const balance = totalIncome - totalExpense;
  
  const monthlyIncome = totalIncome;
  const monthlyExpense = totalExpense;

  const savedGoals = JSON.parse(localStorage.getItem('wealth_savings_goals') || '[]');
  const totalSavings = savedGoals.reduce((acc: number, goal: any) => acc + goal.current, 0);
  const monthlySavings = totalSavings;

  // Calculate dynamic AI advice
  let aiAdvice = t('aiAdviceBody');
  if (transactions.length > 0) {
    const expenseTransactions = transactions.filter(t => t.type === 'expense');
    
    if (expenseTransactions.length > 0) {
      // Find top spending category
      const categoryTotals = expenseTransactions.reduce((acc, curr) => {
        acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
        return acc;
      }, {} as Record<string, number>);

      let topCategory = '';
      let topAmount = 0;
      Object.entries(categoryTotals).forEach(([cat, amount]) => {
        if (amount > topAmount) {
          topAmount = amount;
          topCategory = cat;
        }
      });

      let closestGoal: any = null;
      let closestProgress = -1;
      
      if (savedGoals && savedGoals.length > 0) {
        savedGoals.forEach((goal: any) => {
          const progress = goal.target > 0 ? (goal.current / goal.target) * 100 : 0;
          if (progress < 100 && progress > closestProgress) {
            closestProgress = progress;
            closestGoal = goal;
          }
        });
      }

      const savingsRate = totalIncome > 0 ? ((totalSavings) / totalIncome * 100).toFixed(0) : 0;
      
      const lang = profile.language;
      if (lang === 'en') {
         aiAdvice = `Based on your recent activity, your highest spending category is ${topCategory} at ${formatCurrency(topAmount)}. `;
         if (closestGoal) {
            aiAdvice += `You are ${closestProgress.toFixed(0)}% away from your "${closestGoal.name}" goal. Keep it up!`;
         } else if (Number(savingsRate) > 0) {
            if (Number(savingsRate) > 100) {
               aiAdvice += `You have accumulated a total of ${formatCurrency(totalSavings)} in savings!`;
            } else {
               aiAdvice += `You have currently saved ${savingsRate}% of your total income. Keep up the good work!`;
            }
         } else {
            aiAdvice += `You haven't saved any part of your income. Consider setting up savings goals!`;
         }
      } else {
         aiAdvice = `Таны саяхны гүйлгээнээс харахад, хамгийн их зарцуулсан ангилал нь "${topCategory}" (${formatCurrency(topAmount)}) байна. `;
         if (closestGoal) {
            aiAdvice += `Таны "${closestGoal.name}" зорилгод хүрэхэд ердөө ${formatCurrency(closestGoal.target - closestGoal.current)} буюу ${100 - Number(closestProgress.toFixed(0))}% үлдсэн байна. Энэ эрчээрээ үргэлжлүүлээд байгаарай!`;
         } else if (Number(savingsRate) > 0) {
            if (Number(savingsRate) > 100) {
               aiAdvice += `Та нийт ${formatCurrency(totalSavings)} хуримтлуулсан байна. Энэ эрчээрээ үргэлжлүүлээд байгаарай!`;
            } else {
               aiAdvice += `Та нийт орлогынхоо ${savingsRate}%-ийг хуримтлуулж чадаж байна. Энэ эрчээрээ үргэлжлүүлээд байгаарай!`;
            }
         } else {
            aiAdvice += `Та одоогоор хуримтлал үүсгээгүй байна. Зорилго үүсгэж маргаашдаа хөрөнгө оруулаарай!`;
         }
      }
    } else {
       const lang = profile.language;
       aiAdvice = lang === 'en' ? 'Add some expenses to get personalized AI advice.' : 'Зарлагын гүйлгээгээ нэмснээр хиймэл оюуны зөвлөгөө авах боломжтой.';
    }
  } else {
     const lang = profile.language;
     aiAdvice = lang === 'en' ? 'Add your first transaction to get personalized AI advice.' : 'Эхний гүйлгээгээ нэмснээр хиймэл оюуны зөвлөгөө авах боломжтой.';
  }

  return (
    <div className="space-y-6 lg:space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] font-heading">{t('dashboard')}</h1>
        <p className="text-[var(--text-tertiary)] mt-1">Тавтай морилно уу, өнөөдрийн санхүүгийн тойм.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Balance */}
        <Card className="relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-indigo-400 opacity-80" />
          <CardContent className="p-6 overflow-hidden">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium pl-1 text-[var(--text-tertiary)]">Нийт үлдэгдэл</p>
              <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center shrink-0">
                <Wallet className="w-5 h-5 text-indigo-400" />
              </div>
            </div>
            <div className="pl-1 text-xl md:text-2xl lg:text-xl xl:text-2xl font-bold text-[var(--text-primary)] truncate mb-1" title={formatCurrency(balance)}>{formatCurrency(balance)}</div>
            <div className="pl-1 text-xs text-[var(--text-tertiary)] font-medium whitespace-normal">
              Таны бүртгэлд орсон бүх орлогоос бүх зарлагыг хассан цэвэр дүн
            </div>
          </CardContent>
        </Card>

        {/* Monthly Income */}
        <Card className="relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-emerald-400 opacity-80" />
          <CardContent className="p-6 overflow-hidden">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium pl-1 text-[var(--text-tertiary)]">{t('monthlyIncome')}</p>
              <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center shrink-0">
                <ArrowUpRight className="w-5 h-5 text-emerald-400" />
              </div>
            </div>
            <div className="pl-1 text-xl md:text-2xl lg:text-xl xl:text-2xl font-bold text-[var(--text-primary)] truncate" title={formatCurrency(monthlyIncome)}>{formatCurrency(monthlyIncome)}</div>
          </CardContent>
        </Card>

        {/* Monthly Expense */}
        <Card className="relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-500 to-rose-400 opacity-80" />
          <CardContent className="p-6 overflow-hidden">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium pl-1 text-[var(--text-tertiary)]">{t('monthlyExpense')}</p>
              <div className="w-10 h-10 bg-rose-500/10 rounded-xl flex items-center justify-center shrink-0">
                <ArrowDownRight className="w-5 h-5 text-rose-400" />
              </div>
            </div>
            <div className="pl-1 text-xl md:text-2xl lg:text-xl xl:text-2xl font-bold text-[var(--text-primary)] truncate mb-2" title={formatCurrency(monthlyExpense)}>{formatCurrency(monthlyExpense)}</div>
            <div className="pl-1 flex flex-col gap-1.5 mt-2" title={`Нийт орлогоос зарцуулсан: ${formatCurrency(monthlyExpense)} / ${formatCurrency(monthlyIncome)}`}>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[var(--text-tertiary)]">Орлогын зарцуулалт</span>
                <span className="font-semibold text-rose-400">{monthlyIncome > 0 ? Math.round((monthlyExpense / monthlyIncome) * 100) : 0}%</span>
              </div>
              <div className="w-full h-1.5 bg-[var(--bg-surface-hover)] rounded-full overflow-hidden cursor-help">
                <div 
                  className={`h-full rounded-full ${monthlyIncome > 0 && (monthlyExpense / monthlyIncome) > 0.8 ? 'bg-red-500' : 'bg-rose-400'}`} 
                  style={{ width: `${Math.min(monthlyIncome > 0 ? (monthlyExpense / monthlyIncome) * 100 : 0, 100)}%` }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Savings */}
        <Card className="relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-purple-400 opacity-80" />
          <CardContent className="p-6 overflow-hidden">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium pl-1 text-[var(--text-tertiary)]">{t('monthlySavings')}</p>
              <div className="w-10 h-10 bg-purple-500/10 rounded-xl flex items-center justify-center shrink-0">
                <PiggyBank className="w-5 h-5 text-purple-400" />
              </div>
            </div>
            <div className="pl-1 text-xl md:text-2xl lg:text-xl xl:text-2xl font-bold text-[var(--text-primary)] truncate mb-1" title={formatCurrency(monthlySavings)}>{formatCurrency(monthlySavings)}</div>
            <div className="pl-1 text-xs text-[var(--text-tertiary)] font-medium whitespace-normal">
              Нийт хуримтлуулсан мөнгөн дүн
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Insight */}
      <Card className="bg-gradient-to-r from-indigo-500 to-purple-600 text-[var(--text-primary)] shadow-xl shadow-indigo-500/10 border-0">
        <CardContent className="p-6 sm:p-8 flex items-start sm:items-center gap-4 flex-col sm:flex-row">
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur shrink-0 flex items-center justify-center">
            <Bot className="w-6 h-6 text-[var(--text-primary)]" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-1">{t('aiAdviceTitle')}</h3>
            <p className="text-indigo-100 text-sm leading-relaxed">
              {aiAdvice}
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>{t('spendingTrend')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MOCK_DATA.spendingTrend} margin={{ top: 10, right: 10, left: 20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.9}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.4}/>
                    </linearGradient>
                    <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.9}/>
                      <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.4}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#e5e7eb', fontSize: 13, fontWeight: 500 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                  <Tooltip 
                    cursor={{ fill: '#27272a', opacity: 0.4 }}
                    contentStyle={{ borderRadius: '12px', border: '1px solid #3f3f46', backgroundColor: '#18181b', color: '#e5e7eb', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' }} 
                  />
                  <Bar dataKey="income" name={t('income') as string} fill="url(#colorIncome)" radius={[6, 6, 0, 0]} barSize={24} />
                  <Bar dataKey="expense" name={t('expense') as string} fill="url(#colorExpense)" radius={[6, 6, 0, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('spendingByCategory')}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row items-center gap-6">
            <div className="h-[250px] w-full sm:w-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={MOCK_DATA.categorySpending}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {MOCK_DATA.categorySpending.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(val: number) => formatCurrency(val)}
                    contentStyle={{ borderRadius: '12px', border: '1px solid #27272a', backgroundColor: '#121214', color: '#e5e7eb' }} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-4 w-full">
              {MOCK_DATA.categorySpending.map(cat => (
                <div key={cat.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                    <span className="text-sm font-medium text-[var(--text-secondary)]">{cat.name}</span>
                  </div>
                  <span className="text-sm text-[var(--text-primary)] font-semibold">{formatCurrency(cat.value)}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t('recentTransactions')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="divide-y divide-[#27272a]">
            {transactions.slice(0, 4).map(tx => (
              <div key={tx.id} className="py-4 flex items-center justify-between cursor-pointer hover:bg-[var(--bg-surface-hover)] transition-colors px-2 -mx-2 rounded-xl">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    tx.type === 'income' ? 'bg-emerald-500/10' : 'bg-[var(--bg-surface-hover)]'
                  }`}>
                    {tx.type === 'income' ? (
                      <ArrowUpRight className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <ArrowDownRight className="w-5 h-5 text-[var(--text-tertiary)]" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-medium text-[var(--text-primary)]">{tx.merchant}</h4>
                    <p className="text-sm text-[var(--text-tertiary)]">{tx.category} • {tx.date}</p>
                  </div>
                </div>
                <div className={`font-semibold ${tx.type === 'income' ? 'text-emerald-400' : 'text-[var(--text-secondary)]'}`}>
                  {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
