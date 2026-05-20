export const translations = {
  mn: {
    dashboard: 'Хянах самбар',
    transactions: 'Гүйлгээ',
    budgets: 'Төсөв',
    categories: 'Ангилал',
    savings: 'Хуримтлал',
    reports: 'Тайлан',
    receipt: 'Баримт уншигч',
    aiAssistant: 'AI Туслах',
    aiAdviceTitle: 'Хиймэл оюуны зөвлөгөө',
    aiAdviceBody: 'Энэ сард таны хоолны зардал өмнөх сартай харьцуулахад 5%-иар буурсан байна. Ингээд үргэлжлүүлээрэй! Сүүлийн 4 сарын турш та тогтмол хэмнэлт хийсэн байна. Энэ эрчээрээ байвал та "Шинэ лаптоп" зорилгодоо 2 долоо хоногийн өмнө хүрэх болно.',
    profileSettings: 'Профайл ба Тохиргоо',
    logout: 'Гарах',
    
    // Dashboard
    totalBalance: 'Нийт үлдэгдэл',
    monthlyIncome: 'Сарын орлого',
    monthlyExpense: 'Сарын зарлага',
    monthlySavings: 'Нийт хуримтлал',
    recentTransactions: 'Сүүлийн гүйлгээнүүд',
    spendingTrend: 'Зарцуулалтын диаграмм',
    spendingByCategory: 'Зарлага ангиллаар',
    incomeVsExpense: 'Орлого ба Зарлага',

    // Transactions
    allTransactions: 'Бүх гүйлгээ',
    smartAdd: 'Ухаалгаар нэмэх',
    manualAdd: 'Гараар нэмэх',
    searchPlaceholder: 'Хайх...',
    date: 'Огноо',
    merchant: 'Утга / Байгууллага',
    category: 'Ангилал',
    amount: 'Дүн',
    method: 'Төлбөрийн хэрэгсэл',
    save: 'Хадгалах',
    cancel: 'Болих',
    edit: 'Засах',
    delete: 'Устгах',

    // Settings
    personalInfo: 'Хувийн мэдээлэл',
    name: 'Нэр',
    email: 'И-мэйл',
    appSettings: 'Веб сайт тохиргоо',
    currency: 'Мөнгөн тэмдэгт',
    theme: 'Загвар',
    language: 'Хэл',

    // Common
    income: 'Орлого',
    expense: 'Зарлага',
    other: 'Бусад',
    food: 'Хоол',
    transport: 'Унаа',
    shopping: 'Дэлгүүр',
    rent: 'Түрээс',
    entertainment: 'Үзвэр үйлчилгээ'
  },
  en: {
    dashboard: 'Dashboard',
    transactions: 'Transactions',
    budgets: 'Budgets',
    categories: 'Categories',
    savings: 'Savings',
    reports: 'Reports',
    receipt: 'Receipt Scanner',
    aiAssistant: 'AI Assistant',
    aiAdviceTitle: 'AI Advice',
    aiAdviceBody: 'Your food expenses have decreased by 5% compared to last month. Keep it up! Over the last 4 months you have saved consistently. At this rate, you will reach your "New laptop" goal 2 weeks earlier.',
    profileSettings: 'Profile & Settings',
    logout: 'Logout',

    // Dashboard
    totalBalance: 'Total Balance',
    monthlyIncome: 'Monthly Income',
    monthlyExpense: 'Monthly Expense',
    monthlySavings: 'Total Savings',
    recentTransactions: 'Recent Transactions',
    spendingTrend: 'Spending Trend',
    spendingByCategory: 'Spending by Category',
    incomeVsExpense: 'Income vs Expense',

    // Transactions
    allTransactions: 'All Transactions',
    smartAdd: 'Smart Add',
    manualAdd: 'Manual Add',
    searchPlaceholder: 'Search...',
    date: 'Date',
    merchant: 'Merchant / Concept',
    category: 'Category',
    amount: 'Amount',
    method: 'Payment Method',
    save: 'Save',
    cancel: 'Cancel',
    edit: 'Edit',
    delete: 'Delete',

    // Settings
    personalInfo: 'Personal Information',
    name: 'Name',
    email: 'Email',
    appSettings: 'Website Settings',
    currency: 'Currency',
    theme: 'Theme',
    language: 'Language',

    // Common
    income: 'Income',
    expense: 'Expense',
    other: 'Other',
    food: 'Food',
    transport: 'Transport',
    shopping: 'Shopping',
    rent: 'Rent',
    entertainment: 'Entertainment'
  }
};

export type ValidKey = keyof typeof translations.mn;

export function getTranslation(key: string, lang: string = 'mn'): string {
  const translationsMap: any = translations;
  if (lang === 'en') {
    return translationsMap.en[key] || translationsMap.mn[key] || key;
  }
  return translationsMap.mn[key] || key;
}
