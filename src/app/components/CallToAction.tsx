import { ArrowRight, MessageCircle } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export function CallToAction() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen py-16 sm:py-20 px-4 sm:px-6 bg-gradient-to-r from-cyan-600 via-blue-600 to-green-600 relative overflow-hidden flex items-center">
      {/* Animated background elements */}
      <div className="absolute top-10 left-10 w-48 h-48 sm:w-64 sm:h-64 bg-white rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-48 h-48 sm:w-64 sm:h-64 bg-white rounded-full opacity-10 blur-3xl"></div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10 w-full">
        <ScrollReveal>
          <MessageCircle className="w-12 h-12 sm:w-16 sm:h-16 text-white mx-auto mb-4 sm:mb-6 drop-shadow-lg" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6" style={{ fontFamily: 'Playfair Display SC, serif', letterSpacing: '2px', textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' }}>
            READY TO GROW YOUR BUSINESS?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-white/90 mb-8 sm:mb-10 leading-relaxed max-w-2xl mx-auto" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Let's discuss how we can help you achieve your digital marketing goals. 
            Get in touch today for a free consultation.
          </p>
          <button
            onClick={scrollToContact}
            className="inline-flex items-center gap-2 px-8 sm:px-10 py-4 sm:py-5 bg-white text-cyan-600 rounded-lg hover:bg-gray-100 transition-all duration-300 text-base sm:text-lg font-semibold shadow-2xl hover:scale-110 hover:shadow-white/30"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Contact Us Now
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </ScrollReveal>
      </div>
    </section>
  );
}