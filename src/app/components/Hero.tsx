import { ArrowRight } from 'lucide-react';
import { AnimatedGraphic } from './AnimatedGraphic';
import { ScrollReveal } from './ScrollReveal';

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6 bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden flex items-center">
      {/* Neon glow effects */}
      <div className="absolute top-20 left-10 w-64 h-64 sm:w-96 sm:h-96 bg-cyan-500 rounded-full opacity-20 blur-[120px]"></div>
      <div className="absolute bottom-20 right-10 w-64 h-64 sm:w-96 sm:h-96 bg-green-500 rounded-full opacity-20 blur-[120px]"></div>
      
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
          <ScrollReveal direction="left">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight" style={{ fontFamily: 'Playfair Display SC, serif', textShadow: '0 0 30px rgba(6, 182, 212, 0.5)' }}>
              GROW YOUR BUSINESS ONLINE
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 sm:mb-8 leading-relaxed" style={{ fontFamily: 'Poppins, sans-serif' }}>
              We help businesses thrive in the digital world with cutting-edge marketing strategies, 
              SEO optimization, and compelling online presence.
            </p>
            <button
              onClick={scrollToContact}
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-cyan-500 to-green-500 text-white rounded-lg hover:from-cyan-400 hover:to-green-400 transition-all duration-300 text-base sm:text-lg font-medium hover:scale-110 hover:shadow-2xl hover:shadow-cyan-500/50"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Get Started
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </ScrollReveal>
          
          <ScrollReveal direction="right" delay={0.2}>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl shadow-cyan-500/20 border border-cyan-500/30">
                <AnimatedGraphic type="marketing" />
              </div>
              {/* Decorative neon elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 sm:w-32 sm:h-32 bg-green-500 rounded-full opacity-30 blur-3xl"></div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 sm:w-32 sm:h-32 bg-cyan-500 rounded-full opacity-30 blur-3xl"></div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}