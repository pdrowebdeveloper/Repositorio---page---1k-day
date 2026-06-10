import React from 'react';
import { Gift, Sparkles } from 'lucide-react';

export default function BonusSection() {
  const mainBonus = {
    url: 'https://i.imgur.com/15pSUKZ.jpeg',
    alt: 'Bônus Especial: +20 receitas de roupas juninas'
  };

  const secondaryBonuses = [
    { url: 'https://i.imgur.com/CWuQ6am.jpeg', alt: 'Bônus 2' },
    { url: 'https://i.imgur.com/JvT3Efj.jpeg', alt: 'Bônus 3' },
    { url: 'https://i.imgur.com/6CuF85G.jpeg', alt: 'Bônus 4' },
    { url: 'https://i.imgur.com/ZTVXxHJ.jpeg', alt: 'Bônus 5' }
  ];

  return (
    <section id="bonus" className="py-16 sm:py-24 bg-[#812D18] relative overflow-hidden select-none border-b-8 border-junina-dark">
      
      {/* Decorative premium radial illumination matching professional SaaS overlays */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-amber-500/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-amber-300/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header container */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          
          {/* Badge at the very top */}
          <div className="inline-flex items-center gap-1.5 px-4.5 py-1.5 bg-white/10 border border-white/20 text-white rounded-full text-[11px] sm:text-xs font-bold tracking-widest uppercase mb-6 font-poppins shadow-sm">
            <Gift className="w-3.5 h-3.5 fill-yellow-300 text-transparent shrink-0" />
            PRESENTES EXCLUSIVOS PARA VOCÊ
          </div>

          {/* Headline - "Bônus que vão facilitar ainda mais a sua criação" */}
          <h2 className="font-poppins text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white mb-4 uppercase leading-tight">
            Bônus que vão <span className="text-yellow-300 font-extrabold block sm:inline">facilitar ainda mais</span> a sua criação
          </h2>
        </div>

        {/* 1. Main Featured Bonus Image (Highlight on Top) */}
        <div className="max-w-xl mx-auto mb-12 relative group">
          
          {/* Glowing element behind the featured bonus card */}
          <div className="absolute -inset-1.5 rounded-[28px] bg-gradient-to-tr from-yellow-400/30 to-amber-500/10 blur shadow-2xl pointer-events-none" />
          
          {/* Delicate ribbon tag indicating highlight status */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-amber-500 text-[#3e2723] text-[10px] sm:text-xs font-black px-5 py-1.5 rounded-full shadow-md z-30 tracking-wider uppercase border border-yellow-200/45 flex items-center gap-1 whitespace-nowrap">
            ✨ BÔNUS ESPECIAL ✨
          </div>

          <div className="relative overflow-hidden rounded-[24px] border-4 border-amber-50 bg-white/5 shadow-2xl p-1.5 transition-transform duration-300 group-hover:scale-[1.015]">
            {/* Direct internal stitching layout decoration */}
            <div className="absolute inset-[5px] rounded-[19px] border-2 border-dashed border-amber-950/10 pointer-events-none z-10" />
            <img 
              src={mainBonus.url} 
              alt={mainBonus.alt}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-auto rounded-[18px] relative z-20 shadow-inner"
            />
          </div>
        </div>

        {/* 2. Secondary Bonuses Grid (2 columns on tablet/desktop wide, beautiful aligned layout) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
          {secondaryBonuses.map((bonus, idx) => (
            <div 
              key={idx}
              className="relative overflow-hidden rounded-[24px] border-4 border-amber-50 bg-white/5 shadow-xl p-1.5 transition-transform duration-300 hover:scale-[1.015] group"
            >
              {/* Handcrafted interior design boundary line */}
              <div className="absolute inset-[5px] rounded-[19px] border-2 border-dashed border-amber-950/10 pointer-events-none z-10" />
              <img 
                src={bonus.url} 
                alt={bonus.alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-auto rounded-[18px] relative z-20 shadow-inner"
              />
            </div>
          ))}
        </div>

        {/* Footnote text matching the *Estes bônus estão inclusos... pattern */}
        <div className="text-center mt-12 sm:mt-16">
          <p className="text-xs sm:text-sm text-amber-100/70 font-poppins font-medium flex items-center justify-center gap-1.5 italic">
            <Sparkles className="w-4 h-4 text-yellow-300 fill-yellow-300" />
            *Todos estes bônus estão inclusos gratuitamente no seu material por tempo limitado.
          </p>
        </div>

      </div>
    </section>
  );
}
