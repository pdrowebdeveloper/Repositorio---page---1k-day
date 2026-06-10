import React from 'react';
import { Heart, Sparkles, BookOpen, Award, Smile } from 'lucide-react';

interface MentorSectionProps {
  onCtaClick?: () => void;
}

export default function MentorSection({ onCtaClick }: MentorSectionProps) {
  return (
    <section id="mentora" className="py-14 sm:py-20 bg-gingham-light relative overflow-hidden border-b-8 border-junina-bege select-none">
      {/* Decorative subtle top shade background to integrate with sections */}
      <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-b from-junina-bege/20 to-transparent" />
      
      {/* Small floating decorative elements */}
      <span className="absolute top-10 right-[8%] text-3xl opacity-15 pointer-events-none transform rotate-12">🪅</span>
      <span className="absolute bottom-10 left-[8%] text-3xl opacity-15 pointer-events-none transform -rotate-12">🌽</span>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        {/* Core Layout Card - Premium, styled similarly to the offer section for consistency */}
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#fffefe] via-[#fefcf8] to-[#fbf7f0] rounded-[36px] border-4 border-junina-bege paper-shadow relative stitch-border p-6 sm:p-10 md:p-12 overflow-hidden">
          
          {/* Subtle floral/thematic corner background decoration */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-junina-yellow/10 rounded-bl-[100px] pointer-events-none" />
          
          {/* Main content wrapper: flex/grid layout structured for beautiful responsive behaviour */}
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 relative z-10">
            
            {/* Left side: Expert Photo + Frame */}
            <div className="w-full md:w-2/5 flex flex-col items-center justify-center shrink-0">
              
              <div className="relative group">
                {/* Visual support shape behind the photo, like a playful warm accent shape */}
                <div className="absolute -inset-2 bg-gradient-to-tr from-junina-orange via-junina-yellow to-junina-terracotta rounded-[32px] opacity-20 group-hover:opacity-30 blur-sm transition duration-300 pointer-events-none" />
                
                {/* Thick accent background supporting frame */}
                <div className="absolute inset-0 bg-[#f4eae1] rounded-[28px] transform rotate-3 group-hover:rotate-1 duration-300 transition-transform pointer-events-none border border-junina-brown/10 shadow-[0_4px_10px_rgba(78,34,19,0.1)]" />
                
                {/* Actual Photo container */}
                <div className="relative bg-white p-3 rounded-[28px] transform -rotate-1 group-hover:rotate-0 duration-300 transition-transform border border-junina-bege shadow-lg max-w-[260px] sm:max-w-[280px]">
                  <img 
                    src="https://i.imgur.com/46nX6vnl.jpeg" 
                    alt="Luana Cardoso - Mentora Lulu" 
                    referrerPolicy="no-referrer"
                    className="w-full h-auto aspect-[4/5] object-cover rounded-[20px] select-none shadow-inner"
                  />
                  
                  {/* Miniature thematic overlay badge */}
                  <div className="absolute -bottom-3 -right-3 bg-junina-orange text-white p-2.5 rounded-full shadow-lg border border-junina-yellow transition-transform duration-300 hover:scale-110">
                    <Heart className="w-4 h-4 fill-white text-white" />
                  </div>
                </div>
              </div>
              
            </div>

            {/* Right side: High-hierarchy Text block */}
            <div className="w-full md:w-3/5 text-center md:text-left flex flex-col justify-center">
              
              {/* Small top pre-headline */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-junina-yellow/20 text-junina-terracotta rounded-full text-xs font-bold uppercase tracking-wider mb-3 w-fit mx-auto md:mx-0">
                <Sparkles className="w-3.5 h-3.5 fill-junina-yellow text-junina-terracotta" />
                Conheça quem está por trás da coleção
              </div>

              {/* Title Section */}
              <h3 className="font-title text-xl sm:text-2xl text-junina-terracotta font-extrabold tracking-tight mb-1">
                Conheça sua mentora Lulu
              </h3>

              {/* Highlight Name */}
              <h4 className="font-title text-3xl sm:text-4xl md:text-5xl font-black text-junina-brown mb-5">
                Luana Cardoso
                <span className="text-junina-orange ml-1">.</span>
              </h4>

              {/* Enhanced, warm and specialist first-person description */}
              <div className="text-sm sm:text-base text-junina-brown/90 font-sans font-medium leading-relaxed mb-6 space-y-4">
                <p>
                  Oi, eu sou a Luana, mas muitas alunas me conhecem como Lulu. Sou apaixonada por crochê e por criar amigurumis cheios de carinho.
                </p>
                <p>
                  Criei a Coleção Junina da Lulu para ajudar você a produzir peças temáticas, fofas e bem acabadas, mesmo que esteja começando agora.
                </p>
                <p>
                  Meu objetivo é deixar cada passo simples, claro e prazeroso, para você criar personagens lindos para decorar, presentear ou vender.
                </p>
              </div>

              {/* Horizontal Divider */}
              <div className="w-full h-0.5 bg-junina-bege mb-6" />

              {/* Core Mini Highlights / Seals */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
                
                <div className="bg-white/70 rounded-xl p-2.5 border border-junina-bege flex sm:flex-col items-center sm:items-start gap-2.5 sm:gap-1.5">
                  <div className="w-8 h-8 rounded-lg bg-junina-orange/10 flex items-center justify-center text-junina-orange shrink-0">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-title text-xs font-black text-junina-brown">Profissional</h5>
                    <p className="text-[10px] text-junina-terracotta font-semibold">em crochê</p>
                  </div>
                </div>

                <div className="bg-white/70 rounded-xl p-2.5 border border-junina-bege flex sm:flex-col items-center sm:items-start gap-2.5 sm:gap-1.5">
                  <div className="w-8 h-8 rounded-lg bg-junina-yellow/10 flex items-center justify-center text-junina-yellow shrink-0">
                    <Heart className="w-4 h-4 fill-junina-yellow text-junina-yellow/30" />
                  </div>
                  <div>
                    <h5 className="font-title text-xs font-black text-junina-brown">Especialista</h5>
                    <p className="text-[10px] text-junina-terracotta font-semibold">em amigurumi</p>
                  </div>
                </div>

                <div className="bg-white/70 rounded-xl p-2.5 border border-junina-bege flex sm:flex-col items-center sm:items-start gap-2.5 sm:gap-1.5">
                  <div className="w-8 h-8 rounded-lg bg-junina-terracotta/10 flex items-center justify-center text-junina-terracotta shrink-0">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-title text-xs font-black text-junina-brown">Criadora da</h5>
                    <p className="text-[10px] text-junina-terracotta font-semibold">Coleção Junina da Lulu</p>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Centered CTA Button requested by user */}
        <div className="flex justify-center mt-10">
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
