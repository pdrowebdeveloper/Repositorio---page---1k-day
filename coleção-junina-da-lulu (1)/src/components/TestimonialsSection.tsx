import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, MessageSquare, Play, FastForward } from 'lucide-react';

interface TestimonialsSectionProps {
  onCtaClick?: () => void;
}

export default function TestimonialsSection({ onCtaClick }: TestimonialsSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(3.5);
  const touchStartX = useRef<number | null>(null);
  const autoPlayTimer = useRef<NodeJS.Timeout | null>(null);

  // Video states
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);

  const testimonials = [
    {
      id: 'dep-new',
      alias: 'Novo Depoimento',
      imageUrl: 'https://i.imgur.com/axZWinQl.jpeg'
    },
    {
      id: 'dep1',
      alias: 'Depoimento 1',
      imageUrl: 'https://i.imgur.com/TYUBm6q.jpeg'
    },
    {
      id: 'dep2',
      alias: 'Depoimento 2',
      imageUrl: 'https://i.imgur.com/OwFiHIz.jpeg'
    },
    {
      id: 'dep3',
      alias: 'Depoimento 3',
      imageUrl: 'https://i.imgur.com/tVExP4H.jpeg'
    },
    {
      id: 'dep4',
      alias: 'Depoimento 4',
      imageUrl: 'https://i.imgur.com/KEMd55pl.jpeg'
    }
  ];

  // Dynamically update slides-to-show based on screen width to fit hierarchy
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setSlidesToShow(1.3); // Mobile: smaller, partial view
      } else if (window.innerWidth < 768) {
        setSlidesToShow(2.2); // Tablet
      } else {
        setSlidesToShow(3.5); // Desktop: slightly smaller slides to elevate pyramid hierarchy
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, testimonials.length - Math.floor(slidesToShow));

  // Auto-play timer for secondary testimonials
  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, [currentIndex, slidesToShow]);

  const startAutoPlay = () => {
    stopAutoPlay();
    autoPlayTimer.current = setInterval(() => {
      handleNext();
    }, 4500);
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

  // Video toggle play/pause click: restarts to 0 and unmutes on first click, then toggles play/pause on subsequent clicks
  const handleToggleVideo = () => {
    if (videoRef.current) {
      if (!hasPlayed) {
        videoRef.current.currentTime = 0;
        videoRef.current.muted = false;
        videoRef.current.play().then(() => {
          setIsPlaying(true);
          setHasPlayed(true);
        }).catch((err) => {
          console.warn('Playback click starting fallback: ', err);
          setIsPlaying(true);
          setHasPlayed(true);
        });
      } else {
        if (videoRef.current.paused) {
          videoRef.current.play().then(() => {
            setIsPlaying(true);
          }).catch((err) => {
            console.warn('Play resume error: ', err);
          });
        } else {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      }
    }
  };

  // Discrete 10s Skip function
  const handleForward10s = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.currentTime += 10;
    }
  };

  return (
    <section id="depoimentos" className="py-20 bg-gingham-dark relative overflow-hidden border-b-8 border-junina-dark select-none">
      
      {/* Decorative environment elements */}
      <span className="absolute top-10 left-[4%] text-6xl opacity-15 pointer-events-none select-none">🎈</span>
      <span className="absolute bottom-10 right-[4%] text-6xl opacity-15 pointer-events-none select-none">🔥</span>

      <div className="container mx-auto px-4 md:px-8 relative z-10 text-white">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 select-none">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 text-junina-yellow rounded-full text-xs font-bold uppercase tracking-wider mb-3 animate-pulse">
            <MessageSquare className="w-3.5 h-3.5 text-junina-yellow" />
            Amor de Aluna
          </div>
          <h2 className="font-title text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            Quem já criou, recomenda!
          </h2>
          <p className="text-base sm:text-lg text-amber-100/80 font-sans font-semibold">
            Confira a alegria de quem já teceu a Coleção Junina da Lulu!
          </p>
          <div className="w-24 h-1 bg-junina-yellow/50 mx-auto mt-4 rounded-full" />
        </div>

        {/* 1. PRINCIPAL VIDEO TESTIMONIAL HIGHLIGHT (Pyramid Top) */}
        <div className="max-w-[320px] sm:max-w-[350px] mx-auto mb-16 relative">
          
          {/* Subtle outer glow layer to look integrated and pop */}
          <div className="absolute -inset-2.5 rounded-[30px] bg-gradient-to-tr from-junina-yellow/45 to-junina-orange/20 blur shadow-2xl pointer-events-none" />

          {/* Golden Ribbon Banner / Tag saying "Destaque" */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#f4a116] to-[#e38d0d] text-white text-[10px] sm:text-xs font-bold px-4.5 py-1.5 rounded-full shadow-md z-30 tracking-wider uppercase border border-amber-400/40 select-none flex items-center gap-1 whitespace-nowrap">
            <span>✨</span> DEPOIMENTO DE UMA DAS ALUNAS <span>✨</span>
          </div>

          <div 
            onClick={handleToggleVideo}
            className="relative aspect-[9/16] w-full bg-stone-900 rounded-[24px] overflow-hidden border-4 border-amber-50 shadow-[0_16px_35px_rgba(0,0,0,0.6)] group cursor-pointer"
          >
            {/* Direct video tag with loop, muted before first play, playsInline */}
            <video
              ref={videoRef}
              src="https://i.imgur.com/VFFseZe.mp4"
              referrerPolicy="no-referrer"
              playsInline
              loop
              muted={!hasPlayed}
              autoPlay
              className="w-full h-full object-cover select-none"
            />

            {/* 1. Custom Canva Style Overlay - Displayed before user clicks to begin the main audio experience */}
            {!hasPlayed && (
              <div className="absolute inset-0 bg-black/40 backdrop-blur-[0.5px] flex flex-col justify-between p-6 text-center select-none z-20">
                <div />

                {/* Main CTA Block */}
                <div className="flex flex-col items-center gap-4">
                  {/* Canva style premium circular play emblem */}
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-b from-[#f4a116] to-[#e38d0d] text-white flex items-center justify-center shadow-2xl duration-300 transition-transform relative group-hover:scale-105 active:scale-95">
                    {/* Pulsing ring indicator */}
                    <div className="absolute inset-0 rounded-full bg-junina-yellow/45 animate-ping pointer-events-none" />
                    <Play className="w-8 sm:w-9 h-8 sm:h-9 text-white fill-white translate-x-0.5" />
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="font-title text-base sm:text-lg font-black text-amber-100 drop-shadow-md uppercase tracking-wider leading-tight">
                      Clique aqui para assistir
                    </h4>
                    <p className="text-[11px] sm:text-xs text-white/95 font-sans font-medium drop-shadow max-w-[210px] mx-auto leading-tight">
                      Veja o depoimento real e sinta como é fácil criar a coleção! 😍
                    </p>
                  </div>
                </div>

                {/* Silent auto preview indicator */}
                <span className="text-[9px] sm:text-[10px] text-amber-200/70 font-sans tracking-wide uppercase font-bold animate-pulse">
                  🔇 Toque para escutar com áudio
                </span>
              </div>
            )}

            {/* 2. Custom Paused Overlay - Displayed after first play if video is manually paused by clicking */}
            {hasPlayed && !isPlaying && (
              <div className="absolute inset-0 bg-black/35 flex flex-col justify-center items-center gap-2 select-none z-20 text-center animate-fade-in">
                <div className="w-14 h-14 rounded-full bg-white/20 text-white backdrop-blur-md flex items-center justify-center shadow-xl border border-white/30 transform transition-transform group-hover:scale-110">
                  <Play className="w-6 h-6 text-white fill-white translate-x-0.5" />
                </div>
                <span className="text-xs text-amber-100 font-bold uppercase tracking-wider drop-shadow-sm select-none">
                  Vídeo Pausado
                </span>
                <span className="text-[10px] text-white/70 font-sans font-medium drop-shadow">
                  Toque para continuar assistindo
                </span>
              </div>
            )}

            {/* Premium Discrete '+10s' skip controller - Only shown during play, no standard seek bar or volume rails to prevent clutter */}
            {isPlaying && (
              <div className="absolute bottom-4 right-4 z-30 select-none">
                <button
                  onClick={handleForward10s}
                  className="bg-black/65 hover:bg-black/85 text-white hover:text-junina-yellow backdrop-blur-md border border-white/20 rounded-full px-3 py-1.5 text-[10px] sm:text-xs font-semibold flex items-center gap-1 transition-all duration-200 active:scale-95 cursor-pointer shadow-lg"
                  title="Avançar 10 segundos"
                >
                  <span>Avançar 10s</span>
                  <FastForward className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 2. OTHER INDIVIDUAL RECIPE TESTIMONIALS (Pyramid Base - Smaller and Organized) */}
        <div className="text-center max-w-xl mx-auto mb-6 select-none">
          <p className="text-sm text-amber-100/60 font-sans font-bold uppercase tracking-wider">
            Veja mais orgulho de nossas artesãs:
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto px-1 sm:px-6">
          
          {/* Arrow Left */}
          <div className="absolute top-1/2 left-[-6px] sm:left-[-16px] -translate-y-1/2 z-20">
            <button
              onClick={() => { handlePrev(); startAutoPlay(); }}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-junina-terracotta hover:bg-junina-orange hover:text-white flex items-center justify-center shadow-lg border border-junina-bege/60 transition duration-300 transform active:scale-95 cursor-pointer"
              aria-label="Anterior"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>

          {/* Arrow Right */}
          <div className="absolute top-1/2 right-[-6px] sm:right-[-16px] -translate-y-1/2 z-20">
            <button
              onClick={() => { handleNext(); startAutoPlay(); }}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-junina-terracotta hover:bg-junina-orange hover:text-white flex items-center justify-center shadow-lg border border-junina-bege/60 transition duration-300 transform active:scale-95 cursor-pointer"
              aria-label="Próximo"
            >
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>

          {/* Carousel Viewport */}
          <div 
            className="overflow-hidden py-1"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onMouseEnter={stopAutoPlay}
            onMouseLeave={startAutoPlay}
          >
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${Math.min(currentIndex, Math.max(0, testimonials.length - slidesToShow)) * (100 / slidesToShow)}%)`,
              }}
            >
              {testimonials.map((dep) => (
                <div 
                  key={dep.id}
                  style={{
                    flex: `0 0 ${100 / slidesToShow}%`,
                    width: `${100 / slidesToShow}%`,
                  }}
                  className="px-2 shrink-0 group"
                >
                  <img 
                    src={dep.imageUrl} 
                    alt={dep.alias}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-auto max-h-[380px] object-contain rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.3)] select-none group-hover:scale-[1.015] duration-300 transition-all border border-white/5 opacity-85 group-hover:opacity-100"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center items-center gap-1.5 mt-5 sm:mt-8">
            {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => { setCurrentIndex(dotIdx); startAutoPlay(); }}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === dotIdx ? 'w-5 bg-junina-yellow' : 'w-1.5 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Ir para o slide ${dotIdx + 1}`}
              />
            ))}
          </div>

        </div>

        {/* Swipe instructions */}
        <p className="text-center text-xs text-amber-200/40 mt-5 font-sans select-none italic">
          💡 Deslize horizontalmente ou use as setas para conferir os depoimentos!
        </p>

        {/* Access offer fold CTA Button */}
        <div className="flex justify-center mt-10 sm:mt-14">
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
    </section>
  );
}
