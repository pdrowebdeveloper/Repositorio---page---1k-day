import React from 'react';
import { BookOpen, Gift, Star, ChevronRight, Heart, Eye } from 'lucide-react';
import HeaderFlags from './HeaderFlags';
import { ASSETS } from '../data';

interface HeroSectionProps {
  onCtaClick: () => void;
}

export default function HeroSection({ onCtaClick }: HeroSectionProps) {
  const [viewers, setViewers] = React.useState(9);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setViewers(prev => {
        const change = Math.floor(Math.random() * 3) - 1; // -1, 0, or +1
        const next = prev + change;
        return next < 6 ? 6 : next > 12 ? 12 : next;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative pt-16 pb-20 md:py-24 bg-wood-pattern overflow-hidden text-white border-b-8 border-junina-terracotta">
      {/* Dynamic Festivity Flags */}
      <HeaderFlags numberOfFlags={14} className="opacity-95" />

      {/* Decorative Lights & Lanterns floating */}
      <div className="absolute top-8 left-4 md:left-8 w-1.5 h-16 bg-amber-950/40 z-0 hidden lg:block" />
      <div className="absolute top-24 left-2.5 md:left-6 w-5 h-8 bg-junina-yellow/90 rounded-b-full blur-[3px] animate-pulse z-10 hidden lg:block" />
      
      <div className="absolute top-8 right-4 md:right-8 w-1.5 h-20 bg-amber-950/40 z-0 hidden lg:block" />
      <div className="absolute top-28 right-2.5 md:right-6 w-5 h-8 bg-junina-yellow/90 rounded-b-full blur-[3px] animate-pulse z-10 hidden lg:block" />

      {/* Background warm radial overlay for spotlighting */}
      <div className="absolute inset-0 bg-radial from-amber-700/25 via-amber-950/80 to-junina-dark/95 z-0" />

      {/* Floating Sparkles & Festivity Ornaments */}
      <div className="absolute top-1/4 left-10 md:left-12 text-junina-yellow/45 animate-pulse hidden md:block">
        <Star className="w-8 h-8 fill-junina-yellow/20" />
      </div>
      <div className="absolute bottom-1/4 right-8 lg:right-16 text-junina-orange/45 animate-bounce hidden md:block" style={{ animationDuration: '6s' }}>
        <Star className="w-6 h-6 fill-junina-orange/20" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Mockups and Crochet Figurines (from core e-book visual) */}
          <div className="lg:col-span-5 pt-8 lg:pt-0 max-w-lg mx-auto lg:max-w-none flex flex-col items-center justify-center relative">
            <div className="relative group">
              {/* Backglow element behind mockup */}
              <div className="absolute inset-0 bg-radial from-junina-yellow/30 to-transparent blur-3xl scale-125 z-0 animate-pulse pointer-events-none" />

              {/* Decorative Corn/Sunflower near box on left */}
              <div className="absolute -left-6 -bottom-6 w-20 h-20 z-20 pointer-events-none transform -rotate-12 animate-bounce" style={{ animationDuration: '4.5s' }}>
                <span className="text-4xl">🌻</span>
              </div>
              <div className="absolute -right-6 bottom-4 w-16 h-16 z-20 pointer-events-none transform rotate-12">
                <span className="text-4xl">🌽</span>
              </div>
              <div className="absolute -top-4 right-1/4 w-14 h-14 z-20 pointer-events-none transform -rotate-45">
                <span className="text-3xl">🎈</span>
              </div>

              {/* Core Image Asset: mockup + figures */}
              <img 
                src={ASSETS.heroMockup} 
                alt="Coleção Junina da Lulu Mockup" 
                referrerPolicy="no-referrer"
                loading="eager"
                fetchPriority="high"
                width="420"
                height="450"
                className="w-full h-auto max-w-[340px] md:max-w-[420px] mx-auto object-contain z-10 relative drop-shadow-wood hover:scale-[1.03] duration-500 transition-transform"
              />
            </div>

            {/* Little shelf board representation */}
            <div className="w-4/5 h-4 bg-gradient-to-r from-amber-950 via-amber-850 to-amber-950 rounded-full shadow-lg border-t border-amber-500/20 opacity-90 -mt-2 blur-[1px]" />
          </div>

          {/* Right Column: Copy & Conversions */}
          <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start select-none">
            
            {/* Top Badge: "Curso completo com receitas passo a passo em PDF" */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-junina-orange text-white text-xs md:text-sm font-bold uppercase tracking-wider mb-5 border-2 border-junina-yellow shadow-md">
              <span className="text-sm">🔥</span> Curso completo com receitas passo a passo em PDF <span className="text-sm">🔥</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight text-white mb-4 leading-[1.12]">
              <span className="font-brand font-normal text-4xl sm:text-5xl xl:text-6xl block mb-2">Coleção Junina da Lulu</span>
              <span className="font-title text-junina-yellow drop-shadow-md text-3xl sm:text-4xl xl:text-5xl">+37 receitas passo a passo</span>
            </h1>



            {/* Action CTA Button */}
            <div className="relative w-full sm:w-auto">
              {/* Backing decorative glow effect for CTA */}
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-junina-yellow to-junina-orange opacity-30 blur-lg animate-pulse" />
              
              <button
                onClick={onCtaClick}
                id="hero-cta-btn"
                className="relative w-full sm:w-auto overflow-hidden rounded-[18px] bg-gradient-to-b from-[#f4a116] to-[#e38d0d] text-junina-brown font-sans font-semibold text-sm sm:text-base uppercase tracking-wider hover:brightness-105 transition-all duration-200 shadow-xl border border-amber-600/30 cursor-pointer flex items-center justify-between p-0 active:top-[2px]"
              >
                {/* Inner Stitching overlay to replicate the handcrafted stitch */}
                <div className="absolute inset-[3px] rounded-[15px] border-2 border-dashed border-white/45 pointer-events-none z-10" />

                {/* Left primary text action */}
                <span className="pl-5 pr-4 sm:pl-8 sm:pr-6 py-4.5 font-semibold tracking-wider bg-transparent z-20 select-none">
                  Quero receber as receitas agora
                </span>
                
                {/* Vertical Dotted Divider & Heart Compartment */}
                <div className="flex items-center justify-center border-l border-dashed border-stone-800/25 h-14 px-4.5 bg-white/5 z-20 relative">
                  <span className="text-lg filter drop-shadow-sm select-none animate-pulse">❤️</span>
                </div>
              </button>
            </div>

            {/* Simulated Live Viewers counter */}
            <div className="mt-3 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/35 text-xs text-amber-200 font-sans border border-white/5 shadow-inner">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <Eye className="w-3.5 h-3.5 text-junina-yellow" />
              <span>
                <span className="font-extrabold text-junina-yellow select-none">{viewers}</span> pessoas vendo a página agora
              </span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
