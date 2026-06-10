import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Eye } from 'lucide-react';

interface MaterialInsideSectionProps {
  onCtaClick?: () => void;
}

export default function MaterialInsideSection({ onCtaClick }: MaterialInsideSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const images = [
    {
      url: 'https://i.imgur.com/KpRChGH.png',
      alt: 'Interna do PDF - Parte 1',
    },
    {
      url: 'https://i.imgur.com/CJ2PTIx.png',
      alt: 'Interna do PDF - Parte 2',
    },
    {
      url: 'https://i.imgur.com/Dhk68Wm.png',
      alt: 'Interna do PDF - Parte 3',
    },
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= images.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? images.length - 1 : prev - 1));
  };

  // Infinitely pass slide elements automatically
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 4000); // passes to next image every 4 seconds
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.touches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
      touchStartX.current = null;
    }
  };

  return (
    <section id="material-por-dentro" className="py-16 sm:py-20 bg-[#f9f5ed] relative overflow-hidden border-b-8 border-junina-bege select-none">
      
      {/* Gingham motif header line */}
      <div className="absolute top-0 inset-x-0 h-1.5 bg-gingham-light bg-[#f4a116]/10" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <div className="inline-flex items-center gap-1 px-3 py-1 bg-amber-500/10 text-amber-800 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Eye className="w-3.5 h-3.5" />
            Conteúdo Real
          </div>
          <h2 className="font-title text-3xl sm:text-4xl font-black text-junina-brown mb-4 leading-tight">
            Veja por dentro o material que você vai receber
          </h2>
          <p className="text-sm sm:text-base text-junina-terracotta leading-relaxed font-sans font-semibold max-w-xl mx-auto">
            Não é um monte de imagem solta. Você recebe uma coleção organizada para abrir no celular ou computador e acompanhar cada receita com mais segurança.
          </p>
          <div className="w-16 h-1 bg-[#e38d0d]/40 mx-auto mt-4 rounded-full" />
        </div>

        {/* Carousel Wrapper */}
        <div className="relative max-w-4xl mx-auto px-1 sm:px-12 mb-12">
          
          {/* Arrow Left */}
          <div className="absolute top-1/2 left-[-10px] sm:left-1 -translate-y-1/2 z-20">
            <button
              onClick={handlePrev}
              type="button"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-junina-brown hover:bg-junina-orange hover:text-white flex items-center justify-center shadow-lg border border-amber-900/10 transition-all duration-300 transform active:scale-95 cursor-pointer"
              aria-label="Imagem Anterior"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 h-6 stroke-[2.5]" />
            </button>
          </div>

          {/* Arrow Right */}
          <div className="absolute top-1/2 right-[-10px] sm:right-1 -translate-y-1/2 z-20">
            <button
              onClick={handleNext}
              type="button"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-junina-brown hover:bg-junina-orange hover:text-white flex items-center justify-center shadow-lg border border-amber-900/10 transition-all duration-300 transform active:scale-95 cursor-pointer"
              aria-label="Próxima Imagem"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 h-6 stroke-[2.5]" />
            </button>
          </div>

          {/* Carousel viewport */}
          <div 
            className="overflow-hidden rounded-2xl md:rounded-[28px] bg-white p-2.5 sm:p-5 border-4 border-amber-50 shadow-[0_12px_28px_rgba(0,0,0,0.08)]"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
          >
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {images.map((item, idx) => (
                <div 
                  key={idx}
                  className="w-full shrink-0 px-1"
                  style={{ flex: '0 0 100%' }}
                >
                  <img
                    src={item.url}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-auto max-h-[500px] object-contain rounded-xl select-none"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center items-center gap-2 mt-6">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === idx ? 'w-6 bg-junina-orange' : 'w-2 bg-junina-brown/20 hover:bg-junina-brown/40'
                }`}
                aria-label={`Ir para imagem ${idx + 1}`}
              />
            ))}
          </div>

        </div>

        {/* CTA Button centered at bottom */}
        {onCtaClick && (
          <div className="flex flex-col items-center justify-center mt-10 md:mt-12">
            <div className="relative w-full sm:w-auto max-w-md">
              {/* Backing decorative glow effect for CTA */}
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-junina-yellow to-junina-orange opacity-30 blur-lg animate-pulse" />
              
              <button
                onClick={onCtaClick}
                className="relative w-full sm:w-auto overflow-hidden rounded-[18px] bg-gradient-to-b from-[#f4a116] to-[#e38d0d] text-junina-brown font-sans font-semibold text-sm sm:text-base uppercase tracking-wider hover:brightness-105 transition-all duration-200 shadow-xl border border-amber-600/30 cursor-pointer flex items-center justify-between p-0 active:top-[2px]"
              >
                {/* Inner Stitching overlay to replicate the handcrafted stitch */}
                <div className="absolute inset-[3px] rounded-[15px] border-2 border-dashed border-white/45 pointer-events-none z-10" />

                {/* Left primary text action */}
                <span className="pl-6 pr-5 sm:pl-8 sm:pr-6 py-4 font-bold tracking-wider bg-transparent z-20 select-none">
                  Quero receber as receitas agora
                </span>
                
                {/* Vertical Dotted Divider & Heart Compartment */}
                <div className="flex items-center justify-center border-l border-dashed border-stone-800/25 h-14 px-4.5 bg-white/5 z-20 relative">
                  <span className="text-lg filter drop-shadow-sm select-none animate-pulse">❤️</span>
                </div>
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
