import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import BrandIdentity from './components/BrandIdentity';
import BrandGallery from './components/BrandGallery';
import ColorPalette from './components/ColorPalette';
import TypographySection from './components/TypographySection';
import Footer from './components/Footer';
import AnimatedBackground from './components/ui/AnimatedBackground';
import { FadeIn } from './components/ui/FadeIn';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading for a smooth entrance
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-cream text-brand-black">
        <div className="animate-pulse font-serif text-2xl tracking-[0.2em]">VELOUR & VOGUE</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-cream text-brand-black selection:bg-brand-black selection:text-white font-sans overflow-x-hidden relative">
      <AnimatedBackground />
      <Navigation />
      
      <main className="relative z-10">
        <Hero />
        
        <FadeIn>
          <BrandIdentity />
        </FadeIn>

        <FadeIn delay={200}>
          <BrandGallery />
        </FadeIn>

        <FadeIn delay={200}>
          <div id="system" className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-brand-black/10">
            <ColorPalette />
            <TypographySection />
          </div>
        </FadeIn>
      </main>

      <Footer />
    </div>
  );
};

export default App;