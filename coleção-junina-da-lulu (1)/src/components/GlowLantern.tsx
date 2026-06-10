import React from 'react';

interface GlowLanternProps {
  side: 'left' | 'right';
  className?: string;
}

export default function GlowLantern({ side, className = '' }: GlowLanternProps) {
  const isLeft = side === 'left';

  return (
    <div 
      className={`absolute z-10 hidden md:flex flex-col items-center pointer-events-none ${className}`}
      style={{
        transformOrigin: 'top center',
        animation: 'lantern-swing 5s ease-in-out infinite alternate',
      }}
    >
      {/* Lantern support wire */}
      <div className="w-[2px] h-20 bg-gradient-to-b from-amber-950/20 to-amber-950/80" />

      {/* Decorative hanging hook */}
      <div className="w-5 h-2 rounded-full border-t-2 border-amber-950/80 -mt-1" />

      {/* Main Lantern structure */}
      <div className="w-12 h-20 bg-junina-dark/95 rounded-xl border border-junina-yellow/30 shadow-2xl relative overflow-hidden flex flex-col justify-between p-1">
        {/* Glow light core */}
        <div className="absolute inset-x-2 inset-y-4 rounded-lg bg-radial from-junina-yellow via-junina-orange/70 to-transparent animate-pulse opacity-90 blur-[1px]" />
        
        {/* Top cover cap */}
        <div className="h-2 w-full bg-amber-950 rounded-t-lg border-b border-junina-yellow/40" />
        
        {/* Grid/cage bars of lantern panel */}
        <div className="flex-1 flex justify-around items-stretch px-1 relative z-20">
          <div className="w-[2px] bg-junina-dark/80 h-full" />
          <div className="w-[2px] bg-junina-dark/80 h-full" />
        </div>

        {/* Bottom cap */}
        <div className="h-2 w-full bg-amber-950 rounded-b-lg border-t border-junina-yellow/40" />

        {/* Little hanging tassel */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1.5 h-4 bg-junina-red/90 rounded-sm" />
      </div>

      <style>{`
        @keyframes lantern-swing {
          0% { transform: rotate(-4deg); }
          100% { transform: rotate(4deg); }
        }
      `}</style>
    </div>
  );
}
