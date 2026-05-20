import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { UploadCloud, FileText, CheckCircle2, ChevronRight, Loader2, Image as ImageIcon } from 'lucide-react';
import { useFinance } from '@/context/FinanceContext';

export default function ReceiptScanner() {
  const [scanning, setScanning] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [scannedData, setScannedData] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  
  const { addTransaction, formatCurrency, t } = useFinance();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Create a local URL for display
    const imageUrl = URL.createObjectURL(file);
    setSelectedImage(imageUrl);

    // Read file as Base64 for the API
    const reader = new FileReader();
    reader.onload = () => {
      const base64Data = reader.result as string;
      handleScan(base64Data, file.type);
    };
    reader.readAsDataURL(file);
  };

  const handleScan = async (imageBase64: string, mimeType: string) => {
    setScanning(true);
    try {
      const response = await fetch('/api/scan-receipt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64, mimeType })
      });
      if (!response.ok) {
         throw new Error("Failed to scan receipt");
      }
      const data = await response.json();
      setScannedData(data);
      setScanned(true);
    } catch (error) {
      console.error(error);
      alert("Error scanning receipt. Please try again.");
    } finally {
      setScanning(false);
    }
  };

  const handleSave = () => {
    if (!scannedData) return;
    addTransaction({
      type: 'expense',
      merchant: scannedData.merchant || 'Тодорхойгүй',
      category: scannedData.category || 'Бусад',
      amount: scannedData.amount || 0,
      date: scannedData.date || new Date().toISOString().split('T')[0],
      method: 'Бэлэн бус'
    });
    alert('Гүйлгээ амжилттай нэмэгдлээ!');
    setScanned(false);
    setSelectedImage(null);
    setScannedData(null);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">Баримт уншигч</h1>
        <p className="text-[var(--text-tertiary)]">иБаримт эсвэл дэлгүүрийн баримтын зургаа оруулна уу. AI автоматаар мэдээллийг нь гаргаж авна.</p>
      </div>

      {!scanned ? (
        <Card className="border-dashed border-2 border-[var(--border-subtle)] bg-transparent hover:border-indigo-500/50 transition-colors">
          <CardContent className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 bg-indigo-500/10 text-indigo-400 rounded-full flex items-center justify-center mb-6">
              <UploadCloud className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-[var(--text-primary)]">Баримтаа хуулах эсвэл чирч оруулах</h3>
            <p className="text-[var(--text-tertiary)] max-w-md mb-8">
              JPG, PNG, PDF форматуудыг дэмжинэ. AI автоматаар мэдээллийг нь уншина.
            </p>
            <div className="flex gap-4">
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleFileChange} 
              />
              <Button size="lg" onClick={() => fileInputRef.current?.click()} disabled={scanning}>
                {scanning ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <FileText className="w-4 h-4 mr-2" />}
                {scanning ? 'Уншиж байна...' : 'Файл сонгох'}
              </Button>
              
              <input 
                type="file" 
                ref={cameraInputRef} 
                className="hidden" 
                accept="image/*" 
                capture="environment"
                onChange={handleFileChange} 
              />
              <Button size="lg" variant="outline" onClick={() => cameraInputRef.current?.click()} disabled={scanning}>
                <ImageIcon className="w-4 h-4 mr-2" /> Зураг авах
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Оруулсан баримт</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-[3/4] bg-[var(--bg-surface-hover)] rounded-xl flex items-center justify-center relative overflow-hidden border border-[var(--border-subtle)]">
                {selectedImage ? (
                  <img 
                    src={selectedImage} 
                    alt="Receipt"
                    className="object-cover w-full h-full opacity-90"
                  />
                ) : (
                  <img 
                    src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2671&auto=format&fit=crop" 
                    alt="Receipt template"
                    className="object-cover w-full h-full opacity-50"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/60 to-transparent" />
                <div className="absolute top-4 right-4 bg-emerald-500 text-[var(--text-primary)] px-3 py-1 rounded-full text-xs font-bold flex items-center shadow-lg">
                  <CheckCircle2 className="w-4 h-4 mr-1" /> Амжилттай
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="flex flex-col h-full shadow-lg shadow-black/20 border-indigo-500">
            <CardHeader className="bg-indigo-500/10 rounded-t-2xl border-b border-indigo-500/20">
              <CardTitle className="text-indigo-400 text-xl">Гаргаж авсан мэдээлэл</CardTitle>
              <CardDescription>Хадгалахаасаа өмнө шалгана уу</CardDescription>
            </CardHeader>
            <CardContent className="p-6 flex-1 flex flex-col">
              <div className="space-y-4 flex-1">
                <div className="flex justify-between items-center border-b border-[var(--border-subtle)] pb-2">
                  <span className="text-[var(--text-tertiary)]">Байгууллага</span>
                  <span className="font-semibold text-[var(--text-primary)]">{scannedData?.merchant || 'Тодорхойгүй'}</span>
                </div>
                <div className="flex justify-between items-center border-b border-[var(--border-subtle)] pb-2">
                  <span className="text-[var(--text-tertiary)]">Огноо</span>
                  <span className="font-semibold text-[var(--text-primary)]">{scannedData?.date || new Date().toISOString().split('T')[0]}</span>
                </div>
                <div className="flex justify-between items-center border-b border-[var(--border-subtle)] pb-2">
                  <span className="text-[var(--text-tertiary)]">Санал болгох ангилал</span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                    {scannedData?.category || 'Хоол'}
                  </span>
                </div>
                
                <div className="pt-2">
                  <span className="text-[var(--text-tertiary)] text-sm mb-3 block">Бараанууд</span>
                  <div className="space-y-2 text-[var(--text-secondary)]">
                    {scannedData?.items && scannedData.items.length > 0 ? (
                      scannedData.items.map((item: any, idx: number) => (
                        <div key={idx} className="flex justify-between text-sm">
                          <span>{item.name}</span>
                          <span className="font-medium">{formatCurrency(item.price || 0)}</span>
                        </div>
                      ))
                    ) : (
                      <div className="text-sm text-[var(--text-tertiary)] italic">Барааны мэдээлэл олдсонгүй</div>
                    )}
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-[var(--border-subtle)] mt-4">
                  <span className="font-bold text-[var(--text-primary)]">Нийт дүн</span>
                  <span className="font-bold text-2xl text-indigo-400">{formatCurrency(scannedData?.amount || 0)}</span>
                </div>
              </div>

              <div className="flex gap-3 pt-6 mt-6 border-t border-[var(--border-subtle)]">
                <Button variant="outline" className="flex-1" onClick={() => {
                  setScanned(false);
                  setSelectedImage(null);
                  setScannedData(null);
                }}>Болих</Button>
                <Button variant="outline" className="flex-1">Засах</Button>
                <Button className="flex-1 shadow-md shadow-indigo-500/20" onClick={handleSave}>Хадгалах <ChevronRight className="w-4 h-4 ml-1" /></Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
