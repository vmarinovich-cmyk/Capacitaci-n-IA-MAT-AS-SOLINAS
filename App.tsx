
import React, { useState, useEffect, useCallback } from 'react';
import TitleSlide from './components/TitleSlide';
import ObjectiveSlide from './components/ObjectiveSlide';
import MethodologySlide from './components/MethodologySlide';
import NextStepsSlide from './components/NextStepsSlide';

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    <TitleSlide />,
    <ObjectiveSlide />,
    <MethodologySlide />,
    <NextStepsSlide />
  ];

  const totalSlides = slides.length;

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <div className="relative h-screen w-screen overflow-hidden flex flex-col bg-[#0a0c10]">
      {/* Slide Container */}
      <div className="flex-1 relative">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {slide}
          </div>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-800 z-20">
        <div 
          className="h-full bg-cyan-400 transition-all duration-300" 
          style={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }}
        />
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-6 right-8 flex items-center space-x-4 z-30">
        <button 
          onClick={prevSlide}
          className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/10 text-white"
          aria-label="Previous slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <span className="text-sm font-medium text-gray-400">
          {currentSlide + 1} / {totalSlides}
        </span>
        <button 
          onClick={nextSlide}
          className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/10 text-white"
          aria-label="Next slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default App;
