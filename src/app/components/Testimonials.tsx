import { Star } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      position: 'CEO, TechStart Inc',
      text: 'Growth Nest Digital transformed our online presence completely. Our website traffic increased by 300% within just three months. Their SEO strategies are exceptional!',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      position: 'Founder, E-Commerce Solutions',
      text: 'The team at Growth Nest is incredibly professional and results-driven. Their social media campaigns have helped us connect with our target audience like never before.',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      position: 'Marketing Director, Global Ventures',
      text: 'Outstanding service from start to finish. They built us a beautiful, high-converting website and continue to provide excellent ongoing support. Highly recommended!',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="min-h-screen py-16 sm:py-20 px-4 sm:px-6 bg-gradient-to-br from-black via-gray-900 to-gray-800 relative overflow-hidden flex items-center">
      {/* Background glow */}
      <div className="absolute top-0 right-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-green-500 rounded-full opacity-10 blur-[120px]"></div>
      
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <ScrollReveal>
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display SC, serif', textShadow: '0 0 30px rgba(6, 182, 212, 0.3)' }}>
              What Our Clients Say
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Don't just take our word for it - hear from businesses we've helped grow
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={index} delay={index * 0.1} direction="up">
              <div className="p-6 sm:p-8 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-cyan-500/60 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300 hover:scale-105 h-full flex flex-col">
                {/* Rating */}
                <div className="flex gap-1 mb-4 sm:mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-sm sm:text-base text-gray-300 mb-4 sm:mb-6 leading-relaxed italic flex-grow" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  "{testimonial.text}"
                </p>

                {/* Client Info */}
                <div className="flex items-center gap-3 sm:gap-4 pt-4 border-t border-white/10">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-cyan-500 to-green-500 flex items-center justify-center flex-shrink-0 text-white font-bold text-lg sm:text-xl" style={{ fontFamily: 'Playfair Display SC, serif' }}>
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm sm:text-base" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {testimonial.name}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-400" style={{ fontFamily: 'Poppins, sans-serif' }}>
                      {testimonial.position}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}