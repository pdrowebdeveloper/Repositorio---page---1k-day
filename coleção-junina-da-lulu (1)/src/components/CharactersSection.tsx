import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

interface CharactersSectionProps {
  onCtaClick?: () => void;
}

export default function CharactersSection({ onCtaClick }: CharactersSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(4);
  const touchStartX = useRef<number | null>(null);
  const autoPlayTimer = useRef<NodeJS.Timeout | null>(null);

  // The high resolution requested model photos
  const carouselImages = [
    'https://i.imgur.com/tONZEZV.jpeg',
    'https://i.imgur.com/yrQRdg4l.jpeg',
    'https://i.imgur.com/j9mB0XCl.jpeg',
    'https://i.imgur.com/ESY72xRl.jpeg',
    'https://i.imgur.com/0aqjbaVl.jpeg',
    'https://i.imgur.com/qEjhZRUl.jpeg',
    'https://i.imgur.com/elK0y3fl.jpeg',
    'https://i.imgur.com/DzYtSD9l.jpeg',
    'https://i.imgur.com/9a818AUl.jpeg',
    'https://i.imgur.com/yVulRF2l.jpeg',
    'https://i.imgur.com/rjPQsgdl.jpeg',
    'https://i.imgur.com/R26Jd1Rl.jpeg',
    'https://i.imgur.com/znVLUUfl.jpeg'
  ];

  // Dynamically update slides-to-show based on standard screen viewports
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setSlidesToShow(1.2); // Mobile: partial visibility of the next card
      } else if (window.innerWidth < 768) {
        setSlidesToShow(2.1); // Small Tablet: partial visibility
      } else if (window.innerWidth < 1024) {
        setSlidesToShow(3);   // Medium Tablet: 3 slides
      } else {
        setSlidesToShow(4);   // Desktop viewports: 4 slides
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, carouselImages.length - Math.floor(slidesToShow));

  // Restores current index inside bounds if viewport shifts dramatically
  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [maxIndex, currentIndex]);

  // Auto-play effect
  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, [currentIndex, slidesToShow]);

  const startAutoPlay = () => {
    stopAutoPlay();
    autoPlayTimer.current = setInterval(() => {
      handleNext();
    }, 3500); // Cycles every 3.5s
  };

  const stopAutoPlay = () => {
    if (autoPlayTimer.current) {
      clearInterval(autoPlayTimer.current);
    }
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  // Touch Swipe helper functions for mobile and tablet users
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    stopAutoPlay();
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
    <section id="personagens" className="py-14 sm:py-20 bg-gingham-light relative overflow-hidden border-b-8 border-junina-terracotta select-none">
      {/* Soft overlay divider to add depth to craft feeling */}
      <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-b from-junina-terracotta/10 to-transparent" />
      
      {/* Small floating thematic emojis */}
      <span className="absolute top-8 left-[6%] text-4xl sm:text-5xl opacity-15 pointer-events-none transform -rotate-12 animate-pulse">🌽</span>
      <span className="absolute bottom-12 right-[6%] text-4xl sm:text-5xl opacity-15 pointer-events-none transform rotate-45">🌻</span>
      <span className="absolute top-1/2 right-[3%] text-3xl sm:text-4xl opacity-10 pointer-events-none">🎈</span>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Heading & Sub-headlines */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14">

          <h2 className="font-title text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-junina-brown mb-3 sm:mb-4 leading-tight">
            Veja as belezuras que você vai criar 😍
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-junina-terracotta font-sans font-semibold max-w-3xl mx-auto whitespace-pre-line leading-relaxed">
            Personagens, comidas típicas, bichinhos e enfeites juninos para você criar uma coleção completa.
          </p>

          <div className="w-20 sm:w-24 h-1 bg-junina-orange/40 mx-auto mt-5 sm:mt-6 rounded-full" />
        </div>

        {/* Carousel Framework Viewport */}
        <div className="relative max-w-6xl mx-auto px-1 sm:px-6">
          
          {/* Arrow Left controller */}
          <div className="absolute top-1/2 left-[-8px] sm:left-[-16px] -translate-y-1/2 z-20">
            <button
              onClick={() => { handlePrev(); startAutoPlay(); }}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-junina-terracotta hover:bg-junina-orange hover:text-white flex items-center justify-center shadow-lg border border-junina-bege/60 transition duration-300 transform active:scale-95 cursor-pointer"
              aria-label="Anterior"
            >
              <ChevronLeft className="w-5 sm:w-6 h-5 sm:h-6 stroke-[2.5]" />
            </button>
          </div>

          {/* Arrow Right controller */}
          <div className="absolute top-1/2 right-[-8px] sm:right-[-16px] -translate-y-1/2 z-20">
            <button
              onClick={() => { handleNext(); startAutoPlay(); }}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-junina-terracotta hover:bg-junina-orange hover:text-white flex items-center justify-center shadow-lg border border-junina-bege/60 transition duration-300 transform active:scale-95 cursor-pointer"
              aria-label="Próximo"
            >
              <ChevronRight className="w-5 sm:w-6 h-5 sm:h-6 stroke-[2.5]" />
            </button>
          </div>

          {/* Slider track viewport */}
          <div 
            className="overflow-hidden py-2"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onMouseEnter={stopAutoPlay}
            onMouseLeave={startAutoPlay}
          >
            {/* The actual sliding row of images */}
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${Math.min(currentIndex, Math.max(0, carouselImages.length - slidesToShow)) * (100 / slidesToShow)}%)`,
              }}
            >
              {carouselImages.map((image, idx) => (
                <div 
                  key={idx}
                  style={{
                    flex: `0 0 ${100 / slidesToShow}%`,
                    width: `${100 / slidesToShow}%`,
                  }}
                  className="px-1.5 sm:px-2.5 shrink-0 group"
                >
                  <img 
                    src={image} 
                    alt={`Amigurumi Junino Modelo ${idx + 1}`} 
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[3/4] object-cover rounded-3xl shadow-[0_4px_12px_rgba(0,0,0,0.08)] select-none group-hover:scale-[1.02] group-hover:shadow-[0_6px_16px_rgba(0,0,0,0.12)] duration-300 transition-all"
                  />
                </div>
              ))}
            </div>

          </div>

          {/* Pagination Navigation Dots */}
          <div className="flex justify-center items-center gap-1.5 sm:gap-2 mt-6 sm:mt-10">
            {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => { setCurrentIndex(dotIdx); startAutoPlay(); }}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === dotIdx ? 'w-6 bg-junina-orange' : 'w-2 bg-junina-bege hover:bg-junina-terracotta/40'
                }`}
                aria-label={`Ir para o slide ${dotIdx + 1}`}
              />
            ))}
          </div>

          {/* Centered CTA Button requested by user */}
          <div className="flex justify-center mt-8 sm:mt-12">
            <button
              onClick={() => onCtaClick?.()}
              className="relative overflow-hidden rounded-[18px] bg-gradient-to-b from-[#f4a116] to-[#e38d0d] hover:from-[#f5a825] hover:to-[#eb9513] text-junina-brown font-sans font-black text-sm sm:text-base uppercase tracking-wider hover:brightness-105 hover:scale-[1.03] transition-all duration-200 shadow-xl border border-amber-600/30 cursor-pointer flex items-center justify-center gap-2.5 px-10 py-4.5 active:top-[2px]"
            >
              <div className="absolute inset-[3px] rounded-[15px] border-2 border-dashed border-white/45 pointer-events-none z-10" />
              <span className="relative z-20">Quero acessar</span>
              <span className="relative z-20 text-lg filter drop-shadow-sm select-none animate-pulse">🔥</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
