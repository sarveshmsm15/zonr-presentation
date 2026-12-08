import React from 'react';

interface PhoneMockupProps {
  src: string;
  alt: string;
  className?: string;
}

export const PhoneMockup: React.FC<PhoneMockupProps> = ({ src, alt, className = '' }) => {
  return (
    <div
      className={`relative mx-auto w-[270px] sm:w-[300px] md:w-[310px] rounded-[2.75rem] bg-[#121614] p-[10px] shadow-[0_32px_70px_-15px_rgba(6,26,17,0.45)] ring-1 ring-white/15 ${className}`}
    >
      {/* Side hardware buttons */}
      <div className="absolute -right-[3px] top-28 w-[3px] h-12 bg-[#2a302d] rounded-r-sm" />
      <div className="absolute -left-[3px] top-24 w-[3px] h-8 bg-[#2a302d] rounded-l-sm" />
      <div className="absolute -left-[3px] top-36 w-[3px] h-12 bg-[#2a302d] rounded-l-sm" />

      {/* Screen container */}
      <div className="relative rounded-[2.15rem] overflow-hidden bg-cream-soft aspect-[9/19.5] w-full">
        {/* Top punch-hole camera */}
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-10 w-3 h-3 rounded-full bg-[#121614] ring-1 ring-white/10" />

        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover object-top transition-opacity duration-300"
          loading="lazy"
        />
      </div>
    </div>
  );
};
