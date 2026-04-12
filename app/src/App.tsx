import { useState, useEffect } from 'react';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { QuickLinks } from './sections/QuickLinks';
import { NewsSection } from './sections/NewsSection';
import { AboutSection } from './sections/AboutSection';
import { ServicesSection } from './sections/ServicesSection';
import { StatisticsSection } from './sections/StatisticsSection';
import { TourismSection } from './sections/TourismSection';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './sections/Footer';
import { Toaster } from '@/components/ui/sonner';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-white">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-amber-800 font-medium">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <Header />
      <main>
        <Hero />
        <QuickLinks />
        <NewsSection />
        <AboutSection />
        <ServicesSection />
        <StatisticsSection />
        <TourismSection />
        <ContactSection />
      </main>
      <Footer />
      <Toaster position="top-center" />
    </div>
  );
}

export default App;
