import React from 'react';

interface HeaderFlagsProps {
  className?: string;
  numberOfFlags?: number;
}

export default function HeaderFlags({ className = '' }: HeaderFlagsProps) {
  return (
    <div 
      className={`absolute top-0 inset-x-0 h-24 sm:h-24 lg:h-28 pointer-events-none z-30 ${className}`}
      style={{
        backgroundImage: "url('https://i.imgur.com/hjJt5M8.png')",
        backgroundRepeat: 'repeat-x',
        backgroundPosition: 'top center',
      }}
      // Use media-friendly inline sizes or tailor them safely to avoid small icons
    />
  );
}
