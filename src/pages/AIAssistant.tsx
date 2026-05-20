import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Bot, Send, Sparkles, User, AlertCircle } from 'lucide-react';
import { useFinance } from '@/context/FinanceContext';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    role: 'assistant',
    content: "Сайн байна уу! Би бол таны хиймэл оюунт санхүүгийн туслах байна. Би таны төсөв, орлогын эх үүсвэр, гүйлгээний түүхтэй танилцах эрхтэй. Өнөөдөр танд юугаар туслах вэ?"
  }
];

export default function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const { transactions } = useFinance();

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    const newMessages: ChatMessage[] = [...messages, { id: Date.now().toString(), role: 'user', content: userMsg }];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);

    try {
      // Gather local storage data for context
      const savingsSaved = localStorage.getItem('wealth_savings_goals');
      const sourcesSaved = localStorage.getItem('wealth_income_sources');
      const userData = {
        transactions: transactions,
        savingsGoals: savingsSaved ? JSON.parse(savingsSaved) : [],
        incomeSources: sourcesSaved ? JSON.parse(sourcesSaved) : []
      };

      // Create history formatted for Gemini
      const history = newMessages.slice(1, -1).map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      }));

      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg, history, userData })
      });
      if (!res.ok) throw new Error("Failed to call AI");
      const data = await res.json();
      
      setMessages(prev => [...prev, { 
        id: (Date.now() + 1).toString(), 
        role: 'assistant', 
        content: data.response || "Уучлаарай, алдаа гарлаа."
      }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { 
        id: (Date.now() + 1).toString(), 
        role: 'assistant', 
        content: "Холболтонд алдаа гарлаа. Дараа дахин оролдоно уу."
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col space-y-4 lg:space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] font-heading">Хиймэл оюун</h1>
        <p className="text-[var(--text-tertiary)] mt-1">Санхүү, төсөв, зөвлөгөө болон бусад зүйлсийн талаар асуух.</p>
      </div>

      <Card className="flex-1 flex flex-col border-[var(--border-subtle)] shadow-xl shadow-black/20 overflow-hidden bg-[var(--bg-surface)] relative">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none" />
        
        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 z-10">
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-3 max-w-[85%] sm:max-w-[70%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.role === 'user' ? 'bg-indigo-500 text-[var(--text-primary)]' : 'bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] text-indigo-400 shadow-sm'
                }`}>
                  {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div className={`p-4 rounded-2xl ${
                  msg.role === 'user' 
                    ? 'bg-indigo-500 text-[var(--text-primary)] rounded-tr-sm shadow-md shadow-indigo-500/20' 
                    : 'bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] text-[var(--text-secondary)] rounded-tl-sm shadow-sm leading-relaxed'
                }`}>
                  {msg.content}
                </div>
              </div>
            </div>
          ))}
          
          {isTyping && (
             <div className="flex justify-start">
              <div className="flex gap-3 max-w-[85%]">
                <div className="w-8 h-8 rounded-full bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] text-indigo-400 shadow-sm flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="px-4 py-3 rounded-2xl bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] text-[var(--text-tertiary)] rounded-tl-sm flex items-center gap-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></span>
                </div>
              </div>
             </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 sm:p-6 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] z-10">
          <div className="flex items-start gap-2 mb-4 overflow-x-auto pb-2 scrollbar-none">
            <button type="button" onClick={() => setInput("Би Япон руу аялмаар байна. Санхүүдээ тохируулан яаж хадгалах вэ?")} className="shrink-0 text-sm bg-[var(--bg-surface-hover)] hover:bg-indigo-500/20 hover:text-indigo-300 hover:border-indigo-500/50 text-[var(--text-tertiary)] px-3 py-1.5 rounded-full border border-[var(--border-subtle)] transition-colors">
              "Би Япон руу аялмаар байна. Санхүүгээ яаж төлөвлөх вэ?"
            </button>
            <button type="button" onClick={() => setInput("Миний төсөв ямархуу байна?")} className="shrink-0 text-sm bg-[var(--bg-surface-hover)] hover:bg-indigo-500/20 hover:text-indigo-300 hover:border-indigo-500/50 text-[var(--text-tertiary)] px-3 py-1.5 rounded-full border border-[var(--border-subtle)] transition-colors">
              "Миний төсөв ямархуу байна?"
            </button>
            <button type="button" onClick={() => setInput("Би юунд хамгийн их мөнгө зарцуулсан бэ?")} className="shrink-0 text-sm bg-[var(--bg-surface-hover)] hover:bg-indigo-500/20 hover:text-indigo-300 hover:border-indigo-500/50 text-[var(--text-tertiary)] px-3 py-1.5 rounded-full border border-[var(--border-subtle)] transition-colors">
              "Би юунд хамгийн их мөнгө зарцуулсан бэ?"
            </button>
          </div>
          <form className="relative flex items-center" onSubmit={handleSend}>
            <div className="absolute left-3 text-indigo-500">
              <Sparkles className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl px-12 py-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-[var(--bg-surface-hover)] transition-all text-[var(--text-primary)]"
              placeholder="Мөнгөтэй холбоотой юу ч хамаагүй асуугаарай..."
            />
            <Button 
              type="submit" 
              size="icon" 
              disabled={isTyping || !input.trim()}
              className="absolute right-2 h-10 w-10 shrink-0 rounded-xl bg-indigo-500 text-[var(--text-primary)] shadow-md hover:bg-indigo-600"
            >
              <Send className="w-4 h-4 ml-0.5" />
            </Button>
          </form>
          <div className="flex items-center justify-center mt-3 text-xs text-[var(--text-tertiary)] gap-1">
            <AlertCircle className="w-3 h-3" /> Хиймэл оюун нь шууд санхүүгийн зөвлөгөө биш, ерөнхий чиглэл өгөх болно.
          </div>
        </div>
      </Card>
    </div>
  );
}
