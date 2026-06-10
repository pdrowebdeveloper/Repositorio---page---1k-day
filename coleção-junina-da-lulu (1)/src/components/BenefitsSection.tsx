import React from 'react';

export default function BenefitsSection() {
  const benefitsData = [
    {
      id: 'b1',
      title: 'Receitas organizadas em um só lugar',
      description: 'Tudo pensado para facilitar sua vida, sem precisar procurar modelos soltos.',
      icon: (
        <svg viewBox="0 0 100 100" className="w-14 h-14 text-[#a0361a]" fill="currentColor">
          {/* Detailed yarn/crochet ball design with needles */}
          <circle cx="50" cy="50" r="40" fill="none" stroke="#a0361a" strokeWidth="3" strokeDasharray="3,3" />
          <path d="M50 20 C25 20 20 40 20 50 C20 60 25 80 50 80 C75 80 80 60 80 50 C80 40 75 20 50 20 Z" fill="#b03e20" opacity="0.15" />
          {/* Yarn lines */}
          <path d="M30 35 Q45 25 70 35 M22 45 Q50 30 78 45 M22 55 Q50 70 78 55 M30 65 Q45 75 70 65" fill="none" stroke="#a0361a" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M35 30 Q50 60 65 30 M31 50 Q50 50 69 50 M40 70 Q50 40 60 70" fill="none" stroke="#a0361a" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
          {/* Small crochet loop detail/heart */}
          <path d="M46 44 C46 41 50 39 52 42 C54 39 58 41 58 44 C58 48 52 52 52 52 C52 52 46 48 46 44 Z" fill="#a0361a" />
        </svg>
      )
    },
    {
      id: 'b2',
      title: 'Mais clareza antes de começar',
      description: 'Você entende cada etapa com mais segurança.',
      icon: (
        <svg viewBox="0 0 100 100" className="w-14 h-14 text-[#a0361a]" fill="currentColor">
          {/* Custom Shopping Bag for materials supply */}
          <path d="M30 38 H70 V78 H30 Z" fill="#b03e20" opacity="0.15" />
          <rect x="30" y="38" width="40" height="40" rx="6" fill="none" stroke="#a0361a" strokeWidth="4.5" />
          <path d="M40 38 C40 24 60 24 60 38" fill="none" stroke="#a0361a" strokeWidth="4.5" strokeLinecap="round" />
          {/* Content representing supply/lines inside the bag */}
          <path d="M42 50 H58 M45 58 H55" stroke="#a0361a" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    },
    {
      id: 'b3',
      title: 'Acesse pelo celular ou imprima',
      description: 'Estude quando e onde quiser, do seu jeito.',
      icon: (
        <svg viewBox="0 0 100 100" className="w-14 h-14 text-[#a0361a]" fill="currentColor">
          {/* gift ribbon and box */}
          <path d="M22 42 H78 V80 H22 Z" fill="#b03e20" opacity="0.15" />
          <rect x="22" y="42" width="56" height="38" rx="4" fill="none" stroke="#a0361a" strokeWidth="4.5" />
          <rect x="18" y="30" width="64" height="12" rx="4" fill="#a0361a" />
          {/* Ribbon vertical wrap */}
          <rect x="45" y="30" width="10" height="50" fill="#a0361a" />
          {/* Bow on top */}
          <path d="M35 24 C35 12 48 18 50 30 C52 18 65 12 65 24 C65 34 50 30 50 30 C50 30 35 34 35 24 Z" fill="none" stroke="#a0361a" strokeWidth="4.5" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      id: 'b4',
      title: 'Coleção com tema junino completo',
      description: 'Personagens, comidas, bichinhos e enfeites no mesmo tema.',
      icon: (
        <svg viewBox="0 0 100 100" className="w-14 h-14 text-[#a0361a]" fill="currentColor">
          {/* Stitched ribbon badge / heart model */}
          <path d="M50 20 C25 20 15 45 50 82 C85 45 75 20 50 20 Z" fill="#b03e20" opacity="0.15" />
          <path d="M50 23 C30 23 20 45 50 78 C80 45 70 23 50 23 Z" fill="none" stroke="#a0361a" strokeWidth="4.5" strokeLinejoin="round" />
          {/* Center cute swirl/growth sign */}
          <path d="M50 36 A10 10 0 0 1 60 46 A10 10 0 0 1 50 56 A10 10 0 0 1 40 46 Q40 38 50 38" fill="none" stroke="#a0361a" strokeWidth="4" strokeLinecap="round" />
          <circle cx="50" cy="46" r="3" fill="#a0361a" />
        </svg>
      )
    },
    {
      id: 'b5',
      title: 'Ideal para decorar, presentear ou vender',
      description: 'Peças que encantam e passam mais valor.',
      icon: (
        <svg viewBox="0 0 100 100" className="w-14 h-14 text-[#a0361a]" fill="currentColor">
          {/* Cloud with download arrow */}
          <path d="M25 65 C18 65 12 59 12 52 C12 45 17 40 24 39 C26 28 36 20 48 20 C60 20 69 28 72 38 C79 39 84 45 84 52 C84 59 78 65 71 65 Z" fill="#b03e20" opacity="0.15" />
          <path d="M26 65 Q15 65 15 54 Q15 44 26 43 Q29 24 48 24 Q67 24 70 43 Q81 44 81 54 Q81 65 70 65" fill="none" stroke="#a0361a" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Bold down arrow */}
          <path d="M48 40 V62 M38 52 L48 62 L58 52" fill="none" stroke="#a0361a" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    }
  ];

  return (
    <section id="beneficios" className="py-7 sm:py-9 lg:py-10 bg-[#faf6ee] relative overflow-hidden border-b-4 border-[#e5cb9a]/30 select-none">
      {/* Soft fine decoration lines */}
      <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-[#a0361a]/15 to-transparent animate-pulse" />
      <div className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#a0361a]/15 to-transparent" />

      {/* Main Wrapper with responsive padding */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header with mini junina details */}
        <div className="text-center relative max-w-2xl mx-auto mb-5 sm:mb-6 mt-1">
          <div className="flex items-center justify-center">
            <h2 className="font-title text-xl sm:text-2xl md:text-[25px] font-black text-[#4e2213] tracking-tight px-1.5 leading-tight">
              Por que você vai amar?
            </h2>
          </div>

          {/* Thin aesthetic curved decorative line */}
          <div className="relative flex items-center justify-center mt-1.5">
            <div className="w-16 sm:w-24 h-[2px] bg-gradient-to-r from-transparent via-[#a0361a]/30 to-transparent rounded-full" />
            <div className="absolute text-[8px] text-[#a0361a]/60 select-none">✨</div>
          </div>
        </div>

        {/* Content Region: Compact horizontal line on desktop */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-3.5 xl:gap-5 w-full">
          
          {/* LEFT: Fogueira (Compact side frame) */}
          <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-36 lg:h-36 xl:w-40 xl:h-40 shrink-0 filter drop-shadow-md hover:scale-[1.04] duration-300 transition-transform flex items-center justify-center self-center lg:self-stretch">
            <img 
              src="https://i.imgur.com/zqPO6Ol.png" 
              alt="Fogueira de São João" 
              referrerPolicy="no-referrer"
              loading="lazy"
              className="max-h-full max-w-full object-contain"
            />
          </div>

          {/* CENTER: 5 Beautiful Custom Structured Cards */}
          <div className="flex-1 w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3.5">
            {benefitsData.map((benefit) => (
              <div 
                key={benefit.id}
                className="bg-white rounded-2xl p-4 border border-[#ebdccb] shadow-[0_2px_8px_-1px_rgba(86,34,15,0.06)] hover:shadow-[0_4px_12px_rgba(86,34,15,0.1)] transition-all duration-300 flex flex-col items-center justify-start text-center relative group select-none min-h-[160px] sm:min-h-[170px] lg:min-h-[185px]"
              >
                {/* Handcrafted Stitched inner border */}
                <div className="absolute inset-[3px] rounded-[13px] border border-dashed border-[#cca485]/35 pointer-events-none" />

                {/* Styled icon container */}
                <div className="mb-2.5 relative z-10 transition-transform duration-300 group-hover:scale-110 flex items-center justify-center h-11 w-11 sm:h-12 sm:w-12">
                  <div className="w-full h-full flex items-center justify-center [&>svg]:w-10 [&>svg]:h-10 sm:[&>svg]:w-11 sm:[&>svg]:h-11">
                    {benefit.icon}
                  </div>
                </div>

                {/* Card Title */}
                <h3 className="font-title text-[11px] sm:text-[11.5px] lg:text-xs font-black text-[#56220f] mb-1 leading-snug uppercase tracking-wide relative z-10 min-h-[32px] flex items-center justify-center">
                  {benefit.title}
                </h3>
                
                {/* Card Description */}
                <p className="text-[10px] sm:text-[11px] text-[#714a3a] font-medium leading-relaxed relative z-10 font-sans mt-0.5">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          {/* RIGHT: Bonequinha Caipira (Compact side frame) */}
          <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-36 lg:h-36 xl:w-40 xl:h-40 shrink-0 filter drop-shadow-md hover:scale-[1.04] duration-300 transition-transform flex items-center justify-center self-center lg:self-stretch">
            <img 
              src="https://i.imgur.com/eX2pMvA.png" 
              alt="Bonequinha Caipira de Amigurumi" 
              referrerPolicy="no-referrer"
              loading="lazy"
              className="max-h-full max-w-full object-contain"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
