import React from 'react';
import { ShieldCheck, Lock } from 'lucide-react';

export default function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gingham-dark text-white overflow-hidden border-t-8 border-junina-dark select-none py-8 sm:py-10 flex flex-col justify-center">
      
      {/* Decorative overhead subtle shadow */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/45 pointer-events-none z-0" />

      {/* Main Container */}
      <div className="container mx-auto px-4 relative z-20 flex flex-col items-center gap-6 max-w-[290px] min-[400px]:max-w-sm sm:max-w-xl mx-auto">
        
        {/* Center Content block (Headline, Subheadline) */}
        <div className="text-center">
          <h2 className="font-title text-base sm:text-xl font-extrabold tracking-tight mb-2 text-white leading-tight drop-shadow-sm select-none">
            Pronta para criar sua Festa Junina em amigurumi?
          </h2>
          
          <p className="text-[10px] sm:text-xs text-amber-100/70 leading-relaxed font-sans max-w-sm sm:max-w-lg select-none">
            Garanta agora sua Coleção Junina da Lulu e transforme fios em memórias inesquecíveis.
          </p>
        </div>

        {/* Security & Copyright Footer bar - Clean overlay with premium glassmorphic frosted appearance */}
        <div className="w-full text-[#fff]/60 flex flex-col gap-3 items-center justify-center text-[9px] sm:text-[11px] font-semibold select-none text-center">
          
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-3 uppercase tracking-wider text-amber-100/90 font-bold bg-black/40 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full shadow-lg">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#4caf50]" />
              Compra Segura
            </span>
            <span className="text-white/20 select-none">•</span>
            <span className="flex items-center gap-1">
              <Lock className="w-3 h-3 text-[#ffbe1a]" />
              Acesso Imediato
            </span>
            <span className="text-white/20 select-none">•</span>
            <span>Produto 100% Digital</span>
          </div>

          <p className="text-amber-100/35 font-medium tracking-wide">
            Copyright © {currentYear} • Coleção Junina da Lulu — Todos os direitos reservados.
          </p>

        </div>

      </div>
    </footer>
  );
}

