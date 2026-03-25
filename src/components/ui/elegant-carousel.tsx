import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface SlideData {
  title: string;
  subtitle: string;
  description: string;
  accent: string;
  imageUrl: string;
}

export default function ElegantCarousel({ slides }: { slides: SlideData[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const SLIDE_DURATION = 6000;
  const TRANSITION_DURATION = 800;

  const goToSlide = useCallback(
    (index: number, dir?: 'next' | 'prev') => {
      if (isTransitioning || index === currentIndex) return;
      setDirection(dir || (index > currentIndex ? 'next' : 'prev'));
      setIsTransitioning(true);

      setTimeout(() => {
        setCurrentIndex(index);
        setTimeout(() => {
          setIsTransitioning(false);
        }, 50);
      }, TRANSITION_DURATION / 2);
    },
    [isTransitioning, currentIndex]
  );

  const goNext = useCallback(() => {
    const nextIndex = (currentIndex + 1) % slides.length;
    goToSlide(nextIndex, 'next');
  }, [currentIndex, goToSlide, slides.length]);

  const goPrev = useCallback(() => {
    const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
    goToSlide(prevIndex, 'prev');
  }, [currentIndex, goToSlide, slides.length]);



  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 60) {
      if (diff > 0) goNext();
      else goPrev();
    }
  };

  if (!slides || slides.length === 0) return null;

  const currentSlide = slides[currentIndex];

  return (
    <div
      className="relative w-full overflow-hidden h-[650px] md:h-[700px] bg-transparent rounded-3xl"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background accent wash */}
      <div
        className="absolute inset-0 pointer-events-none transition-colors duration-[800ms] ease-in-out opacity-40 mix-blend-screen"
        style={{
          background: `radial-gradient(ellipse at 70% 50%, ${currentSlide.accent}40 0%, transparent 70%)`,
        }}
      />

      <div className="absolute inset-0 flex flex-col-reverse md:flex-row h-full">
        {/* Left: Text Content */}
        <div className="relative z-10 w-full md:w-1/2 h-1/2 md:h-full flex items-center p-6 sm:p-8 md:p-16">
          <div className="max-w-xl flex flex-col gap-4 md:gap-6 w-full max-h-full overflow-y-auto pr-2 custom-scrollbar pb-4 md:pb-0">
            {/* Collection number */}
            <div
              className={cn(
                "flex items-center gap-4 text-xs font-bold tracking-[0.2em] uppercase transition-all duration-500 ease-in-out shrink-0",
                isTransitioning ? "opacity-0 -translate-y-4" : "opacity-100 translate-y-0"
              )}
              style={{ color: currentSlide.accent }}
            >
              <span className="w-8 h-[1px] bg-current" />
              <span>
                {String(currentIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </span>
            </div>

            {/* Title */}
            <h2
              className={cn(
                "text-2xl sm:text-3xl md:text-5xl font-black uppercase tracking-tight transition-all duration-500 ease-in-out delay-75 shrink-0",
                isTransitioning ? "opacity-0 -translate-y-4" : "opacity-100 translate-y-0"
              )}
            >
              <span className="text-white">{currentSlide.title.split(' ')[0]}</span>{' '}
              <span className="text-amber">{currentSlide.title.split(' ').slice(1).join(' ')}</span>
            </h2>

            {/* Removed Subtitle as requested */}

            {/* Description */}
            <p
              className={cn(
                "text-sm md:text-base text-white/60 leading-relaxed max-w-md transition-all duration-500 ease-in-out delay-150 shrink-0",
                isTransitioning ? "opacity-0 -translate-y-4" : "opacity-100 translate-y-0"
              )}
            >
              {currentSlide.description}
            </p>

            {/* Navigation Arrows */}
            <div className="flex gap-4 mt-2 md:mt-8 shrink-0">
              <button
                onClick={goPrev}
                className="w-12 h-12 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-charcoal transition-colors focus:outline-none focus:ring-2 focus:ring-white/50 cursor-pointer"
                aria-label="Previous slide"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                onClick={goNext}
                className="w-12 h-12 flex items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-charcoal transition-colors focus:outline-none focus:ring-2 focus:ring-white/50 cursor-pointer"
                aria-label="Next slide"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Image & Progress */}
        <div className="relative w-full md:w-1/2 h-1/2 md:h-full flex flex-col p-4 md:p-8">
          <div
            className={cn(
              "relative w-full h-[calc(100%-1rem)] md:h-[calc(100%-1rem)] overflow-hidden rounded-2xl transition-all duration-[800ms] ease-in-out",
              isTransitioning ? "scale-95 opacity-50 blur-sm" : "scale-100 opacity-100 blur-0"
            )}
          >
            <img
              src={currentSlide.imageUrl}
              alt={currentSlide.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `linear-gradient(135deg, ${currentSlide.accent}22 0%, transparent 50%)`,
              }}
            />

            {/* Decorative frame corners attached directly to the image container bounds */}
            <div
              className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 opacity-50 transition-colors duration-500 rounded-tl-2xl pointer-events-none"
              style={{ borderColor: currentSlide.accent }}
            />
            <div
              className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 opacity-50 transition-colors duration-500 rounded-br-2xl pointer-events-none"
              style={{ borderColor: currentSlide.accent }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
