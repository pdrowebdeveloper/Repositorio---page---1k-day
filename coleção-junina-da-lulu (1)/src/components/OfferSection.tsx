import React from 'react';
import { Check, ShieldCheck, Lock, Sparkles, Heart, Gift } from 'lucide-react';
import { ASSETS } from '../data';

interface OfferSectionProps {
  onCtaClick: () => void;
}

export default function OfferSection({ onCtaClick }: OfferSectionProps) {
  const inclusions = [
    '+37 receitas em PDF passo a passo',
    'Fotos de apoio passo a passo detalhado',
    'Lista de materiais de cada receita',
    '7 dias de garantia',
    'Acesso imediato após a confirmação',
    'Acesse no celular ou imprima quando quiser',
    'Suporte via Whatsapp e E-mail'
  ];

  const bonuses = [
    '+1 Coleção Extra de Roupinhas Juninas',
    '+1 Ritual da Peça Perfeita',
    '+1 Combos Juninos Prontos para Vender',
    '+1 Cenários de Fotos que Encantam',
    '+1 Kit Embalagem Encantadora',
    '+1 Lista Inteligente de Materiais',
    'Agenda de Produção Junina'
  ];

  return (
    <section id="oferta" className="py-20 bg-gingham-light relative overflow-hidden border-b-8 border-junina-terracotta">
      {/* Visual background accents */}
      <span className="absolute top-[10%] right-[8%] text-5xl opacity-20 pointer-events-none transform rotate-12">🌽</span>
      <span className="absolute bottom-[10%] left-[8%] text-5xl opacity-20 pointer-events-none transform -rotate-45">🔥</span>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        {/* Core Big Card with cream/beige color scheme */}
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#fffefe] via-[#fefcf8] to-[#fbf7f0] rounded-[36px] border-4 border-junina-bege paper-shadow relative stitch-border p-6 sm:p-10 md:p-12 mt-6">
          
          {/* Badge at the top of the card overlapping the border */}
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-junina-orange text-white font-title text-sm font-bold uppercase tracking-widest px-8 py-2.5 rounded-full shadow-xl border border-junina-yellow flex items-center gap-1.5 z-20">
            <Sparkles className="w-4 h-4 fill-junina-yellow text-junina-yellow animate-spin" style={{ animationDuration: '6s' }} />
            Acesso Completo
          </div>

          {/* Grid Layout inside the Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-4 items-center">
            
            {/* Left side: description and package inclusions list */}
            <div className="lg:col-span-7">
              <h3 className="text-center lg:text-left leading-tight mb-2">
                <span className="font-brand font-normal text-2xl sm:text-3xl text-junina-brown block sm:inline">Coleção Junina da Lulu</span>
                <span className="text-junina-yellow bg-junina-dark border border-junina-yellow/30 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-xl sm:rounded-2xl inline-block transform -rotate-1 shadow-sm font-black whitespace-nowrap ml-1.5 text-xs sm:text-sm font-title align-middle">+37 receitas</span>
              </h3>
              <p className="text-sm sm:text-base text-junina-terracotta leading-relaxed font-semibold mb-6 text-center lg:text-left">
                Tudo o que você precisa para criar peças juninas encantadoras e fofas em amigurumi, sem complicações!
              </p>

              {/* Product Mockup Image requested above the minicard with the contents */}
              <div className="mb-6 flex justify-center hover:scale-[1.02] transition-transform duration-300">
                <img 
                  src="https://i.imgur.com/YdNYZ1p.png" 
                  alt="Mockup do Produto Coleção Junina da Lulu" 
                  referrerPolicy="no-referrer"
                  className="w-full max-w-sm sm:max-w-md h-auto rounded-3xl drop-shadow-[0_12px_28px_rgba(78,34,19,0.18)] object-cover border border-junina-bege/50"
                />
              </div>

              <div className="bg-junina-bege/35 rounded-2xl p-5 border border-dashed border-junina-terracotta/25">
                <span className="block font-title text-xs uppercase tracking-wider text-junina-terracotta font-extrabold mb-3">
                  📦 O que está incluído no pacote:
                </span>
                
                <ul className="space-y-2.5">
                  {inclusions.map((item, idx) => {
                    const isFirst = idx === 0;
                    return (
                      <li key={idx} className={`flex items-start gap-2 text-xs sm:text-sm font-semibold leading-tight ${isFirst ? 'bg-amber-400/20 px-2 py-1.5 rounded-xl border border-amber-400/35 text-junina-brown' : 'text-junina-brown'}`}>
                        <Check className={`w-4 h-4 stroke-[3px] shrink-0 mt-0.5 ${isFirst ? 'text-amber-600' : 'text-[#1b5e20]'}`} />
                        <span>
                          {isFirst ? (
                            <>
                              <span className="bg-[#f1b816] text-[#3e2723] px-2 py-0.5 rounded-lg font-black text-xs sm:text-sm mr-1.5 border border-amber-500/30 shadow-sm">+37 receitas</span>
                              <span className="font-bold">em PDF passo a passo</span>
                            </>
                          ) : item}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <div className="border-t border-dashed border-junina-terracotta/20 my-4" />

                <span className="block font-title text-xs uppercase tracking-wider text-junina-orange font-extrabold mb-3 flex items-center gap-1.5">
                  <Gift className="w-4 h-4 text-junina-orange fill-junina-orange/15 animate-bounce" style={{ animationDuration: '3s' }} />
                  Bônus Inclusos Gratuitamente:
                </span>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                  {bonuses.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-junina-brown font-semibold leading-tight">
                      <Gift className="w-4 h-4 text-junina-orange fill-junina-orange/10 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right side: huge conversion block containing pricing, badges and massive checkout button */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center text-center p-4 bg-amber-50/50 rounded-2xl border border-amber-900/5 relative z-20">
              
              <span className="text-xs font-bold uppercase tracking-wider text-junina-terracotta">
                Investimento Único
              </span>

              {/* Price display with slash-through original for high discount feel */}
              <div className="mt-1 flex items-baseline justify-center gap-2">
                <span className="text-sm font-semibold text-junina-terracotta/50 line-through">De R$ 97,00</span>
                <span className="text-xs bg-junina-red text-white px-2 py-0.5 rounded-md font-title font-bold">GANHE 81% OFF</span>
              </div>

              <div className="my-2.5 flex items-center justify-center text-junina-red">
                <span className="text-xl sm:text-2xl font-black mr-1 font-sans">R$</span>
                <span className="text-5xl sm:text-6.5xl font-black font-title tracking-tight text-junina-red leading-none animate-pulse">
                  17,90
                </span>
              </div>

              {/* Secure statement */}
              <div className="flex items-center justify-center gap-1.5 text-emerald-700 bg-emerald-50 text-[11px] font-bold px-3 py-1.5 rounded-full border border-emerald-200 mb-5 select-none w-full">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Pagamento seguro • Acesso imediato</span>
              </div>

              {/* Huge Button with sliding pulse */}
              <button
                onClick={onCtaClick}
                id="offer-cta-btn"
                className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl bg-gradient-to-b from-junina-yellow to-amber-500 text-junina-brown font-sans font-semibold text-base sm:text-lg uppercase tracking-wide shadow-lg hover:from-white hover:to-junina-yellow hover:scale-[1.03] transition-all duration-300 cursor-pointer active:top-[2px]"
              >
                <span>Quero Garantir Minha Coleção</span>
                <div className="w-6 h-6 rounded-full bg-junina-orange flex items-center justify-center text-white shrink-0">
                  <Heart className="w-3.5 h-3.5 fill-white" />
                </div>
              </button>

              {/* Extra safety and refund marker */}
              <div className="mt-4 flex items-center justify-center gap-1.5 text-[10px] text-junina-terracotta/70 font-semibold uppercase tracking-wider">
                <Lock className="w-3 h-3 text-junina-terracotta/50" />
                <span>Compra Protegida • Suporte Exclusivo</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
