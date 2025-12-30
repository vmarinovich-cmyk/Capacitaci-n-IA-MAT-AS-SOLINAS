
import React from 'react';

const TitleSlide: React.FC = () => {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center bg-[#0a0c10] text-center p-12 slide-enter">
      {/* Logo */}
      <div className="mb-12">
        <div className="w-28 h-28 bg-[#1a1d23] rounded-3xl flex items-center justify-center shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-cyan-400/10 group-hover:bg-cyan-400/20 transition-colors"></div>
          <svg className="w-14 h-14 text-cyan-400 z-10" fill="currentColor" viewBox="0 0 24 24">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
        </div>
      </div>

      {/* Title */}
      <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight max-w-4xl">
        Capacitaciones <br /> en el Hacer
      </h1>

      {/* Date */}
      <p className="text-gray-400 text-lg md:text-xl tracking-[0.3em] font-semibold uppercase">
        Enero – Marzo 26
      </p>
    </div>
  );
};

export default TitleSlide;
