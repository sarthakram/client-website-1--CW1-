import { useState, useEffect } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

interface SlideNavigationProps {
  sections: string[];
}

export function SlideNavigation({ sections }: SlideNavigationProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      
      sections.forEach((sectionId, index) => {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSlide(index);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const scrollToSlide = (index: number) => {
    const element = document.getElementById(sections[index]);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const goToNextSlide = () => {
    if (activeSlide < sections.length - 1) {
      scrollToSlide(activeSlide + 1);
    }
  };

  const goToPrevSlide = () => {
    if (activeSlide > 0) {
      scrollToSlide(activeSlide - 1);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        goToNextSlide();
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goToPrevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSlide]);

  return (
    <>
      {/* Slide Indicators (Desktop) */}
      <div className="hidden md:block fixed right-6 lg:right-8 top-1/2 -translate-y-1/2 z-40">
        <div className="flex flex-col gap-3">
          {sections.map((section, index) => (
            <button
              key={section}
              onClick={() => scrollToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeSlide === index
                  ? 'bg-cyan-400 shadow-lg shadow-cyan-500/50 scale-125'
                  : 'bg-gray-600 hover:bg-gray-500'
              }`}
              aria-label={`Go to ${section} section`}
            />
          ))}
        </div>
      </div>

      {/* Navigation Arrows (Desktop) */}
      <div className="hidden md:flex fixed right-6 lg:right-8 bottom-8 flex-col gap-2 z-40">
        <button
          onClick={goToPrevSlide}
          disabled={activeSlide === 0}
          className={`p-2 rounded-full transition-all duration-300 ${
            activeSlide === 0
              ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
              : 'bg-gray-800/90 text-cyan-400 hover:bg-cyan-500 hover:text-white hover:shadow-lg hover:shadow-cyan-500/50'
          }`}
          aria-label="Previous slide"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
        <button
          onClick={goToNextSlide}
          disabled={activeSlide === sections.length - 1}
          className={`p-2 rounded-full transition-all duration-300 ${
            activeSlide === sections.length - 1
              ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
              : 'bg-gray-800/90 text-cyan-400 hover:bg-cyan-500 hover:text-white hover:shadow-lg hover:shadow-cyan-500/50'
          }`}
          aria-label="Next slide"
        >
          <ChevronDown className="w-5 h-5" />
        </button>
      </div>

      {/* Slide Counter */}
      <div className="fixed left-6 lg:left-8 bottom-8 z-40 px-4 py-2 rounded-full bg-gray-800/90 backdrop-blur-sm border border-cyan-500/30 text-cyan-400 text-sm font-semibold shadow-lg hidden sm:block">
        <span style={{ fontFamily: 'Poppins, sans-serif' }}>
          {activeSlide + 1} / {sections.length}
        </span>
      </div>
    </>
  );
}
