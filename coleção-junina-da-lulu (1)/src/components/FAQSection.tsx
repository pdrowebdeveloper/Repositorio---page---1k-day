import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Star } from 'lucide-react';
import { FAQ_ITEMS, ASSETS } from '../data';

interface FAQSectionProps {
  onCtaClick?: () => void;
}

export default function FAQSection({ onCtaClick }: FAQSectionProps) {
  // Using active object map to allow expanding multiple FAQ accordion folders in parallel
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // We split the list into two columns for desktop as seen in the reference image
  const halfLength = Math.ceil(FAQ_ITEMS.length / 2);
  const leftColumnFaq = FAQ_ITEMS.slice(0, halfLength);
  const rightColumnFaq = FAQ_ITEMS.slice(halfLength);

  return (
    <section id="faq" className="py-20 bg-junina-cream relative overflow-hidden border-b-8 border-junina-terracotta">
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header with banners and symbols */}
        <div className="text-center max-w-2xl mx-auto mb-10 select-none">
          <img 
            src="https://i.imgur.com/GuHPPqm.png" 
            alt="Dúvidas Frequentes" 
            referrerPolicy="no-referrer"
            className="mx-auto h-auto w-full max-w-[260px] sm:max-w-[340px] md:max-w-[380px] object-contain mb-4"
          />
          
          <p className="text-base sm:text-lg text-junina-terracotta font-sans font-semibold">
            Tire todas as suas dúvidas sobre a Coleção Junina da Lulu e comece a criar sem medo!
          </p>
          <div className="w-24 h-1 bg-junina-orange/40 mx-auto mt-4 rounded-full" />
        </div>

        {/* Two Column Grid layout for Desktop, Stacked for Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-6xl mx-auto">
          
          {/* Left Column FAQ */}
          <div className="space-y-4">
            {leftColumnFaq.map((item) => {
              const isOpen = !!expandedItems[item.id];
              return (
                <div 
                  key={item.id}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl border border-junina-bege/60 paper-shadow overflow-hidden transition-all duration-300 hover:bg-white"
                >
                  <button
                    onClick={() => toggleItem(item.id)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-3 font-title text-sm sm:text-base font-extrabold text-junina-brown focus:outline-none cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <div className="w-6 h-6 rounded-full bg-junina-bege/40 text-junina-terracotta flex items-center justify-center shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>
                  
                  {/* Smooth slide wrapper */}
                  <div 
                    className={`transition-all duration-300 ease-in-out ${
                      isOpen ? 'max-h-[300px] border-t border-dashed border-junina-bege/30' : 'max-h-0'
                    } overflow-hidden`}
                  >
                    <div className="px-5 py-4 text-xs sm:text-sm text-junina-terracotta/90 leading-relaxed font-semibold bg-[#fffcf9]">
                      {item.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column FAQ */}
          <div className="space-y-4">
            {rightColumnFaq.map((item) => {
              const isOpen = !!expandedItems[item.id];
              return (
                <div 
                  key={item.id}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl border border-junina-bege/60 paper-shadow overflow-hidden transition-all duration-300 hover:bg-white"
                >
                  <button
                    onClick={() => toggleItem(item.id)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-3 font-title text-sm sm:text-base font-extrabold text-junina-brown focus:outline-none cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <div className="w-6 h-6 rounded-full bg-junina-bege/40 text-junina-terracotta flex items-center justify-center shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>
                  
                  {/* Smooth slide wrapper */}
                  <div 
                    className={`transition-all duration-300 ease-in-out ${
                      isOpen ? 'max-h-[300px] border-t border-dashed border-junina-bege/30' : 'max-h-0'
                    } overflow-hidden`}
                  >
                    <div className="px-5 py-4 text-xs sm:text-sm text-junina-terracotta/90 leading-relaxed font-semibold bg-[#fffcf9]">
                      {item.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Core Premium Action Button below the FAQ */}
        <div className="mt-12 text-center">
          <div className="relative inline-block w-full max-w-xs sm:max-w-md">
            {/* Ambient container glow animation */}
            <div className="absolute -inset-1.5 rounded-[22px] bg-gradient-to-r from-junina-orange to-junina-yellow opacity-20 blur-lg animate-pulse" />
            
            <button
              onClick={onCtaClick}
              className="relative w-full overflow-hidden rounded-[20px] bg-gradient-to-b from-junina-orange via-junina-red to-[#b23b18] text-white font-title font-black text-sm sm:text-base uppercase tracking-wider hover:brightness-105 active:top-[2px] transition-all duration-200 shadow-[0_8px_20px_rgba(212,81,35,0.3)] py-4 px-6 cursor-pointer flex items-center justify-center gap-2 active:scale-98"
            >
              {/* Handcrafted stitch internal guidelines */}
              <div className="absolute inset-[3.5px] rounded-[17px] border border-dashed border-white/20 pointer-events-none" />
              
              <span className="drop-shadow-sm tracking-[0.05em] flex items-center gap-1.5">
                🎉 TIREI MINHAS DÚVIDAS, QUERO COMPRAR
              </span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
