import { Search, Share2, Globe } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export function Services() {
  const services = [
    {
      icon: Search,
      title: 'SEO',
      subtitle: 'Search Engine Optimisation',
      description:
        'Boost your visibility on search engines with our proven SEO strategies. We optimize your website to rank higher and attract organic traffic.',
      color: 'from-cyan-500 to-blue-600',
      glowColor: 'cyan',
    },
    {
      icon: Share2,
      title: 'Social Media Marketing',
      subtitle: '',
      description:
        'Engage your audience across all major platforms. We create compelling content and campaigns that build brand awareness and drive conversions.',
      color: 'from-green-500 to-emerald-600',
      glowColor: 'green',
    },
    {
      icon: Globe,
      title: 'Website Development',
      subtitle: '',
      description:
        'Build a stunning, high-performance website that converts visitors into customers. Modern design meets powerful functionality.',
      color: 'from-cyan-500 to-green-500',
      glowColor: 'cyan',
    },
  ];

  return (
    <section id="services" className="min-h-screen py-16 sm:py-20 px-4 sm:px-6 bg-gradient-to-br from-black via-gray-900 to-gray-800 relative overflow-hidden flex items-center">
      {/* Background glow effect */}
      <div className="absolute top-0 left-1/2 w-64 h-64 sm:w-96 sm:h-96 bg-cyan-500 rounded-full opacity-10 blur-[120px]"></div>
      
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <ScrollReveal>
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display SC, serif', textShadow: '0 0 30px rgba(6, 182, 212, 0.3)' }}>
              Our Services
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Comprehensive digital marketing solutions tailored to your business needs
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} delay={index * 0.1} direction="up">
              <div className={`p-6 sm:p-8 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-${service.glowColor}-500/60 hover:shadow-2xl hover:shadow-${service.glowColor}-500/30 transition-all duration-300 hover:scale-105 group h-full`}>
                <div className={`inline-flex p-3 sm:p-4 rounded-xl bg-gradient-to-br ${service.color} mb-4 sm:mb-6 shadow-lg shadow-${service.glowColor}-500/50 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  {service.title}
                </h3>
                {service.subtitle && (
                  <p className="text-xs sm:text-sm text-gray-400 mb-3 sm:mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {service.subtitle}
                  </p>
                )}
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  {service.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}