import { Link } from 'react-router-dom';
import { Bot, ArrowRight, ScanLine, PieChart, Shield, Sparkles, ChevronRight, Zap, Target } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { motion } from 'motion/react';

const features = [
  {
    icon: ScanLine,
    title: "Ухаалаг баримт уншигч",
    description: "Зүгээр л баримтынхаа зургийг дар. AI автоматаар дүнгүүдийг гаргаж, ангилан бүртгэнэ.",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10"
  },
  {
    icon: PieChart,
    title: "Нарийвчилсан статистик",
    description: "Мөнгө тань хаашаа урсч байгааг тодорхой задлан харж, илүү ухаалгаар төлөвлөөрэй.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10"
  },
  {
    icon: Bot,
    title: "Санхүүгийн AI зөвлөх",
    description: "Таны орлого зарлагын түүхэн дээр тулгуурлан танд тусгайлан хувийн зөвлөгөө өгнө.",
    color: "text-purple-400",
    bg: "bg-purple-500/10"
  },
  {
    icon: Target,
    title: "Хуримтлал ба Зорилго",
    description: "Шинэ утас, машин эсвэл аялалд зориулсан мөнгөө тусгайлан төлөвлөж хуримтлуул.",
    color: "text-amber-400",
    bg: "bg-amber-500/10"
  },
  {
    icon: Zap,
    title: "Хялбар, хурдан",
    description: "Энгийн бөгөөд ойлгомжтой загвар нь таныг хэдхэн хоромд л гүйлгээгээ нэмэх боломжийг олгоно.",
    color: "text-blue-400",
    bg: "bg-blue-500/10"
  },
  {
    icon: Shield,
    title: "Аюулгүй байдал",
    description: "Таны санхүүгийн мэдээлэл нууцлалтай, найдвартай системд 100% хадгалагдана.",
    color: "text-rose-400",
    bg: "bg-rose-500/10"
  }
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-app)] selection:bg-indigo-500/30 overflow-hidden">
      
      {/* Decorative Gradients */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-indigo-600/10 blur-[150px] -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-purple-600/10 blur-[150px] rounded-full translate-x-1/3 pointer-events-none" />

      {/* Navigation */}
      <nav className="border-b border-white/5 bg-[var(--bg-app)]/50 backdrop-blur-xl sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-all duration-300 relative overflow-hidden">
               <span className="text-white font-serif text-[17px] tracking-tighter leading-none mt-1">MW</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button 
               onClick={() => {
                 localStorage.setItem('demoMode', 'true');
                 window.location.href = '/dashboard';
               }}
               variant="outline" className="border-indigo-500 text-indigo-400 hover:bg-indigo-500/10 rounded-full px-6 transition-all hidden sm:flex">
              Демо хувилбар
            </Button>
            <Link to="/login">
              <Button variant="ghost" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hidden sm:flex">Нэвтрэх</Button>
            </Link>
            <Link to="/register">
              <Button className="bg-white text-black hover:bg-gray-200 rounded-full px-6 font-semibold shadow-lg shadow-white/10 transition-all hover:scale-105 active:scale-95">
                Эхлэх
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="py-24 lg:py-40 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-indigo-300 font-medium text-sm mb-10 shadow-xl shadow-indigo-500/10 backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>AI-д суурилсан санхүүгийн веб сайт. Өдөр тутмын амьдралдаа хэрэгжүүл.</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-8xl font-black tracking-tighter text-[var(--text-primary)] mb-8 max-w-5xl mx-auto leading-[1.1]"
          >
            Санхүүгээ удирдах <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400">гялалзсан арга</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl lg:text-2xl text-[var(--text-tertiary)] mb-12 max-w-3xl mx-auto font-light leading-relaxed"
          >
            Мөнгөө хянах, төсөвлөх, баримт уншуулах, хиймэл оюунтай зөвлөлдөх зэрэг бүх хэрэгцээг чинь нэгтгэсэн хүчирхэг платформ. 
          </motion.p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 w-full sm:w-auto">
            <Link to="/register" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto h-16 px-10 rounded-full text-lg font-bold bg-white text-black hover:bg-gray-100 shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(255,255,255,0.3)] transition-all">
                Яг одоо туршиж үзэх <ChevronRight className="w-5 h-5 ml-2 text-gray-600" />
              </Button>
            </Link>
            <Button 
              onClick={() => {
                localStorage.setItem('demoMode', 'true');
                window.location.href = '/dashboard';
              }}
              size="lg" variant="outline" className="w-full sm:w-auto h-16 px-10 rounded-full text-lg font-bold border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/10 hover:border-indigo-500/50 transition-all">
              Демо үзэх
            </Button>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-20 w-full max-w-5xl mx-auto"
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-indigo-500/20 bg-[var(--bg-app)]/50 p-2 backdrop-blur-sm">
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[rgba(5,5,5,0.2)] to-transparent z-10 pointer-events-none" />
                <div className="w-full h-[300px] sm:h-[500px] bg-[var(--bg-app)] rounded-xl flex items-center justify-center relative overflow-hidden border border-[var(--border-subtle)] shadow-inner">
                  {/* Mock Sidebar */}
                  <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-48 border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 flex flex-col gap-4">
                     <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 sm:mb-8 mx-auto sm:mx-0 shadow-lg shadow-indigo-500/20">
                       <span className="text-white font-serif text-[17px] tracking-tighter leading-none mt-0.5">MW</span>
                     </div>
                     <div className="w-8 sm:w-full h-8 rounded-md bg-[var(--bg-surface-active)] mx-auto sm:mx-0" />
                     <div className="w-8 sm:w-full h-8 rounded-md bg-[var(--bg-surface-hover)] mx-auto sm:mx-0" />
                     <div className="w-8 sm:w-full h-8 rounded-md bg-[var(--bg-surface-hover)] mx-auto sm:mx-0" />
                     <div className="w-8 sm:w-full h-8 rounded-md bg-[var(--bg-surface-hover)] mx-auto sm:mx-0" />
                  </div>
                  {/* Mock Content */}
                  <div className="absolute left-16 sm:left-48 right-0 top-0 bottom-0 p-4 sm:p-6 flex flex-col gap-4 sm:gap-6">
                    <div className="flex justify-between items-center w-full">
                      <div className="w-24 sm:w-40 h-6 bg-[var(--bg-surface-border)] rounded" />
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[var(--bg-surface-border)]" />
                    </div>
                    {/* Cards */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                      <div className="h-20 sm:h-24 bg-gradient-to-br from-indigo-500/10 to-indigo-600/5 border border-indigo-500/20 rounded-xl p-3 sm:p-4 flex flex-col justify-between">
                         <div className="w-12 sm:w-16 h-3 sm:h-4 bg-indigo-500/30 rounded" />
                         <div className="w-16 sm:w-24 h-4 sm:h-6 bg-indigo-400 rounded" />
                      </div>
                      <div className="h-20 sm:h-24 bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 border border-emerald-500/20 rounded-xl p-3 sm:p-4 flex flex-col justify-between">
                         <div className="w-12 sm:w-16 h-3 sm:h-4 bg-emerald-500/30 rounded" />
                         <div className="w-16 sm:w-24 h-4 sm:h-6 bg-emerald-400 rounded" />
                      </div>
                      <div className="h-20 sm:h-24 bg-gradient-to-br from-rose-500/10 to-rose-600/5 border border-rose-500/20 rounded-xl p-3 sm:p-4 flex flex-col justify-between">
                         <div className="w-12 sm:w-16 h-3 sm:h-4 bg-rose-500/30 rounded" />
                         <div className="w-16 sm:w-24 h-4 sm:h-6 bg-rose-400 rounded" />
                      </div>
                      <div className="hidden md:flex h-20 sm:h-24 bg-gradient-to-br from-purple-500/10 to-purple-600/5 border border-purple-500/20 rounded-xl p-3 sm:p-4 flex-col justify-between">
                         <div className="w-12 sm:w-16 h-3 sm:h-4 bg-purple-500/30 rounded" />
                         <div className="w-16 sm:w-24 h-4 sm:h-6 bg-purple-400 rounded" />
                      </div>
                    </div>
                    {/* Chart area */}
                    <div className="flex-1 bg-gradient-to-b from-[#121214] to-[#0c0c0e] border border-[var(--border-subtle)] rounded-xl relative overflow-hidden flex items-end">
                      <svg className="w-full h-full text-indigo-500 stroke-current absolute inset-0 drop-shadow-[0_0_15px_rgba(99,102,241,0.3)]" preserveAspectRatio="none" viewBox="0 0 100 100">
                        <path d="M0 100 L 0 60 Q 15 40, 30 50 T 60 30 T 90 20 L 100 15 L 100 100 Z" fill="url(#gradient)" stroke="none" />
                        <path d="M0 60 Q 15 40, 30 50 T 60 30 T 90 20 L 100 15" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <defs>
                          <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                             <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
                             <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                      </svg>
                      
                      <svg className="w-full h-[80%] text-emerald-500 stroke-current absolute inset-0 bottom-0 top-auto drop-shadow-[0_0_15px_rgba(16,185,129,0.2)]" preserveAspectRatio="none" viewBox="0 0 100 100">
                        <path d="M0 100 L 0 80 Q 20 70, 40 85 T 70 70 T 90 60 L 100 55 L 100 100 Z" fill="url(#gradient2)" stroke="none" />
                        <path d="M0 80 Q 20 70, 40 85 T 70 70 T 90 60 L 100 55" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <defs>
                          <linearGradient id="gradient2" x1="0%" y1="0%" x2="0%" y2="100%">
                             <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                             <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                  </div>
                </div>
            </div>
          </motion.div>
        </section>

        {/* Features Carousel / Grid */}
        <section className="py-24 bg-gradient-to-b from-[#050505] to-[#0a0a0c] relative">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-3xl sm:text-5xl font-bold text-[var(--text-primary)] mb-6">Бүгд нэг дор. <br className="sm:hidden"/> Үнэхээр ухаалаг.</h2>
              <p className="text-[var(--text-tertiary)] text-lg max-w-2xl mx-auto">
                Эксель дээр мөнгөө хянах цаг хэдийнээ ард хоцорсон. MW таны амьдралын хэв маягт тохирсон дараагийн үеийн санхүүгийн системийг танилцуулж байна.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-8 rounded-3xl bg-[var(--bg-surface)]/60 border border-white/5 backdrop-blur-sm hover:bg-[#1a1a1f] hover:border-white/10 transition-all duration-300 group"
                >
                  <div className={`w-14 h-14 ${feature.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className={`w-7 h-7 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4 group-hover:text-indigo-200 transition-colors">{feature.title}</h3>
                  <p className="text-[var(--text-tertiary)] font-light leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Call to Action */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-indigo-600/10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/20 blur-[200px] rounded-full pointer-events-none" />
          <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
            <h2 className="text-4xl sm:text-6xl font-black text-[var(--text-primary)] mb-8">
              Санхүүгийн мэдлэгээ <br/> түвшин ахиул
            </h2>
            <p className="text-xl text-indigo-200/80 mb-10 max-w-2xl mx-auto font-light">
              Анхны алхмаа яг одоо хийгээрэй. Энэ нь бүрэн үнэ төлбөргүй бөгөөд таны мөнгийг үржүүлнэ.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button 
                onClick={() => {
                  localStorage.setItem('demoMode', 'true');
                  window.location.href = '/dashboard';
                }}
                size="lg" className="h-16 px-12 rounded-full text-lg font-bold bg-indigo-500 text-[var(--text-primary)] hover:bg-indigo-600 shadow-xl shadow-indigo-500/20 transition-transform hover:scale-105 active:scale-95">
                Демо үзэх
              </Button>
              <Link to="/register">
                <Button size="lg" className="h-16 px-12 rounded-full text-lg font-bold bg-white text-black hover:bg-gray-200 shadow-xl shadow-white/10 transition-transform hover:scale-105 active:scale-95">
                  Бүртгүүлэх
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#030303] py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg shadow-lg shadow-indigo-500/20">
               <span className="text-white font-serif text-[17px] tracking-tighter leading-none mt-0.5">MW</span>
            </div>
          </div>
          <p className="text-[var(--text-tertiary)] text-sm">
            &copy; {new Date().getFullYear()} MW Finance Tracker. Бүх эрх хуулиар хамгаалагдсан.
          </p>
          <div className="flex gap-4">
             <a href="#" className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors">Тусламж</a>
             <a href="#" className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors">Нууцлалын бодлого</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
