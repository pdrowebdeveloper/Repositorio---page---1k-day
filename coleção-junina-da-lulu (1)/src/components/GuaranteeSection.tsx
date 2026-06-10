import React from 'react';
import { Sparkles, ShieldCheck } from 'lucide-react';

interface GuaranteeSectionProps {
  onCtaClick: () => void;
}

export default function GuaranteeSection({ onCtaClick }: GuaranteeSectionProps) {
  return (
    <section id="garantia" className="py-16 sm:py-20 bg-gradient-to-b from-[#fcf9f2] to-[#fbf6eb] relative overflow-hidden border-b-8 border-junina-bege select-none">
      
      {/* Decorative background visual elements */}
      <div className="absolute top-1/2 left-[-5%] -translate-y-1/2 w-48 h-48 bg-junina-yellow/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-[-5%] -translate-y-1/2 w-48 h-48 bg-junina-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 text-center relative z-10">
        
        {/* Big Premium Star Badge representation at the top */}
        <div className="flex justify-center mb-6 relative group">
          {/* Outer glow aura */}
          <div className="absolute w-20 h-20 rounded-full bg-junina-yellow/20 blur-xl animate-pulse" />
          
          {/* Custom crafted premium 3D-like gold star container */}
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-b from-junina-yellow via-amber-500 to-amber-600 rounded-full flex items-center justify-center shadow-[0_8px_24px_rgba(241,184,22,0.35)] border-2 border-white transform transition-transform duration-300 hover:scale-110">
            {/* Inner dashed stitch circular line representing craftsmanship */}
            <div className="absolute inset-[3px] rounded-full border border-dashed border-white/60 pointer-events-none" />
            
            {/* Gorgeous Star Icon */}
            <svg 
              className="w-8 h-8 sm:w-10 sm:h-10 text-white fill-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.15)]"
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24"
            >
              <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.4 8.168L12 18.896l-7.334 3.857 1.4-8.168L.132 9.21l8.2-1.192L12 .587z" />
            </svg>
          </div>
        </div>

        {/* Section Main Title */}
        <h2 className="font-title text-3xl sm:text-4xl md:text-5xl font-black text-junina-dark tracking-tight max-w-2xl mx-auto mb-4 leading-tight">
          Sua Satisfação ou Seu Dinheiro de Volta
        </h2>

        {/* Section Subtitle */}
        <p className="text-sm sm:text-base md:text-lg text-junina-terracotta font-sans font-bold uppercase tracking-wider max-w-xl mx-auto mb-10">
          Acesso Vitalício <span className="text-junina-orange/70 font-black">+</span> Garantia de 7 dias sem perguntas.
        </p>

        {/* Core Premium Action Button */}
        <div className="relative inline-block w-full max-w-xs sm:max-w-md">
          {/* Ambient container glow animation */}
          <div className="absolute -inset-1.5 rounded-[22px] bg-gradient-to-r from-[#43a047] to-emerald-500 opacity-20 blur-xl animate-pulse" />
          
          <button
            onClick={onCtaClick}
            className="relative w-full overflow-hidden rounded-[20px] bg-gradient-to-b from-[#43a047] via-[#2e7d32] to-[#1b5e20] text-white font-sans font-semibold text-sm sm:text-lg uppercase tracking-widest hover:brightness-105 active:top-[2px] transition-all duration-200 shadow-[0_10px_25px_rgba(46,125,50,0.35)] py-4 px-8 cursor-pointer flex items-center justify-center gap-3 active:scale-98"
          >
            {/* Handcrafted stitch internal guidelines */}
            <div className="absolute inset-[3.5px] rounded-[17px] border-[1.5px] border-dashed border-white/20 pointer-events-none" />
            
            <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-white shrink-0 drop-shadow-sm" />
            <span className="drop-shadow-sm tracking-[0.06em]">
              GARANTIR MEU ACESSO
            </span>
          </button>
        </div>

        {/* Tiny security micro-badge */}
        <div className="flex items-center justify-center gap-1.5 text-[11px] text-junina-terracotta/60 font-semibold mt-4">
          <span>🔒 Checkout 100% Protegido e Criptografado</span>
        </div>

      </div>
    </section>
  );
}
