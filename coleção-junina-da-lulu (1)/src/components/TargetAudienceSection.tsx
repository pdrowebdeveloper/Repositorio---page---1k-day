import React from 'react';
import { CheckCircle2, Heart, Sparkles, Scissors, Info } from 'lucide-react';

interface TargetAudienceSectionProps {
  onCtaClick?: () => void;
}

export default function TargetAudienceSection({ onCtaClick }: TargetAudienceSectionProps = {}) {
  const items = [
    {
      title: "1. Para quem está começando no amigurumi",
      description: "Você não precisa ter anos de experiência para criar peças lindas. A coleção foi organizada com receitas simples, claras e fáceis de acompanhar, para que você consiga seguir cada etapa com mais segurança."
    },
    {
      title: "2. Para quem ama crochê e quer novas ideias",
      description: "Se você já faz crochê ou amigurumi, essa coleção vai te entregar modelos temáticos e encantadores para sair do comum e criar peças com cara de Festa Junina."
    },
    {
      title: "3. Para quem quer decorar, presentear ou vender",
      description: "As receitas foram pensadas para criar personagens, bichinhos e decorações que chamam atenção. Você pode usar as peças para decorar sua casa, montar kits, presentear ou até vender suas criações."
    },
    {
      title: "4. Para quen quer uma coleção pronta e organizada",
      description: "Nada de perder tempo procurando modelos soltos pela internet. Aqui você recebe uma coleção completa, com 37 receitas juninas reunidas em um só lugar, prontas para acessar e começar."
    }
  ];

  // Helper to highlight important words in the description
  const highlightText = (text: string) => {
    // List of words or phrases to reinforce with bold/burnt red styling
    const highlights = [
      "começar suas peças com mais segurança",
      "receitas simples, claras e fáceis de acompanhar",
      "conseguir seguir cada etapa com mais segurança",
      "modelos temáticos e encantadores",
      "cara de Festa Junina",
      "decorar sua casa, montar kits, presentear ou até vender suas criações",
      "vender suas criações",
      "37 receitas juninas reunidas em um só lugar",
      "prontas para acessar e começar"
    ];

    let result = text;
    // Walk through and replace with a standard match formatting
    highlights.forEach((phrase) => {
      if (result.includes(phrase)) {
        result = result.replace(
          phrase,
          `<strong class="text-junina-red font-black">${phrase}</strong>`
        );
      }
    });

    // Also default highlights for some common powerful words
    const singleWords = ["coleção completa", "segurança", "decorar", "vender", "receitas"];
    singleWords.forEach((word) => {
      const regex = new RegExp(`\\b(${word})\\b`, 'gi');
      result = result.replace(regex, `<strong class="text-junina-brown font-black">$1</strong>`);
    });

    return <span dangerouslySetInnerHTML={{ __html: result }} />;
  };

  return (
    <section id="para-quem" className="py-14 sm:py-20 bg-[#fbf8f1] relative overflow-hidden border-b-8 border-junina-bege select-none">
      
      {/* Decorative craft lines representing stitches or bunting */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-junina-orange via-junina-red to-junina-yellow opacity-40" />

      {/* Flag garland decor at top-right/top-left */}
      <div className="absolute -top-1 left-8 flex gap-1 opacity-20 pointer-events-none">
        <span className="text-xl">🎏</span>
        <span className="text-xl">🎏</span>
        <span className="text-xl">🎏</span>
      </div>
      <div className="absolute -top-1 right-8 flex gap-1 opacity-20 pointer-events-none">
        <span className="text-xl">🎏</span>
        <span className="text-xl">🎏</span>
        <span className="text-xl">🎏</span>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        {/* Core Highlight Headline in styling requests */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          
          {/* Headline wrapper style: burnt red or dark brown bg, white text, uppercase */}
          <div className="inline-block relative">
            {/* Soft decorative shadow container glow */}
            <div className="absolute inset-0 bg-junina-brown/10 translate-y-1.5 translate-x-1 rounded-2xl sm:rounded-3xl" />
            
            <h2 className="relative font-title text-xl sm:text-2xl md:text-3xl font-black bg-gradient-to-r from-junina-red to-[#882C21] text-white px-6 sm:px-10 py-4 rounded-2xl sm:rounded-3xl uppercase tracking-wider shadow-md border-2 border-junina-bege/20">
              {/* Inner stitch-like dash border */}
              <div className="absolute inset-[3px] rounded-[13px] sm:rounded-[21px] border border-dashed border-white/25 pointer-events-none" />
              ESTA COLEÇÃO PREMIUM É FEITA PARA:
            </h2>
          </div>

          <div className="mt-5 flex items-center justify-center gap-1.5 text-xs text-junina-terracotta font-semibold">
            <Sparkles className="w-4 h-4 text-junina-yellow fill-junina-yellow" />
            <span>Feito com amor, carinho e detalhes inesquecíveis</span>
          </div>
        </div>

        {/* Central main beige block / cardboard element */}
        <div className="max-w-4xl mx-auto bg-white border-2 border-junina-bege rounded-[32px] p-6 sm:p-10 md:p-12 shadow-[0_12px_24px_rgba(215,200,175,0.25)] relative overflow-hidden group">
          
          {/* Background stitch internal guidelines boundary */}
          <div className="absolute inset-[5px] rounded-[27px] border border-dashed border-junina-bege/75 pointer-events-none" />
          
          {/* Subtle background decoration (watermark) */}
          <div className="absolute bottom-4 right-4 text-6xl opacity-[0.03] pointer-events-none">
            🧶
          </div>
          <div className="absolute top-4 left-4 text-6xl opacity-[0.03] pointer-events-none">
            🌽
          </div>

          {/* List items representation (2-column layout on desktop, list on mobile) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
            {items.map((item, index) => (
              <div 
                key={index} 
                className="flex items-start gap-4 p-3 rounded-2xl hover:bg-amber-50/20 transition-all duration-200"
              >
                {/* Custom glowing check icons container in yellow/green highlight */}
                <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0 shadow-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 fill-emerald-100" />
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="font-title text-base sm:text-lg font-black text-junina-brown leading-snug">
                    {item.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>

          {/* Decorative craft stitches dividers on the middle */}
          <div className="mt-8 pt-6 border-t border-dashed border-junina-bege/60 text-center flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-xs text-junina-terracotta font-semibold">
            <span className="flex items-center gap-1">✨ Sem complicações</span>
            <span className="hidden sm:inline text-junina-bege">•</span>
            <span className="flex items-center gap-1">🧶 Do iniciante ao avançado</span>
            <span className="hidden sm:inline text-junina-bege">•</span>
            <span className="flex items-center gap-1">❤️ Suporte carinhoso da Lulu</span>
          </div>

        </div>

        {/* Centered CTA Button below the main card */}
        <div className="mt-10 text-center relative z-20">
          <div className="inline-block relative">
            {/* Backing decorative glow effect for CTA */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-junina-yellow to-junina-orange opacity-40 blur-md animate-pulse" />
            
            <button
              onClick={onCtaClick}
              className="relative overflow-hidden rounded-[18px] bg-gradient-to-b from-[#f4a116] to-[#e38d0d] text-junina-brown font-sans font-semibold text-sm sm:text-base uppercase tracking-wider hover:brightness-105 hover:scale-[1.03] active:translate-y-0.5 transition-all duration-200 shadow-xl border border-amber-600/30 cursor-pointer flex items-center justify-center p-0"
            >
              {/* Inner Stitching overlay to replicate the handcrafted stitch */}
              <div className="absolute inset-[3px] rounded-[15px] border-2 border-dashed border-white/45 pointer-events-none z-10" />

              {/* Primary text action */}
              <span className="pl-6 pr-6 py-4.5 font-semibold tracking-wider bg-transparent z-20 select-none flex items-center justify-center gap-2">
                Quero garantir agora 😍
              </span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
