import { Target, Users, TrendingUp, Award } from 'lucide-react';
import { AnimatedGraphic } from './AnimatedGraphic';
import { ScrollReveal } from './ScrollReveal';

export function About() {
  const features = [
    {
      icon: Target,
      title: 'Strategic Approach',
      description: 'Data-driven strategies tailored to your goals',
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Experienced professionals dedicated to your success',
    },
    {
      icon: TrendingUp,
      title: 'Proven Results',
      description: 'Track record of growing businesses online',
    },
    {
      icon: Award,
      title: 'Quality First',
      description: 'Excellence in every project we undertake',
    },
  ];

  return (
    <section id="about" className="min-h-screen py-16 sm:py-20 px-4 sm:px-6 bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden flex items-center">
      {/* Neon glow effects */}
      <div className="absolute top-20 left-10 w-64 h-64 sm:w-96 sm:h-96 bg-green-500 rounded-full opacity-10 blur-[120px]"></div>
      <div className="absolute bottom-20 right-10 w-64 h-64 sm:w-96 sm:h-96 bg-cyan-500 rounded-full opacity-10 blur-[120px]"></div>
      
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
          <ScrollReveal direction="left">
            <div className="relative order-2 md:order-1">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-cyan-500/20 border border-cyan-500/30">
                <AnimatedGraphic type="team" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 sm:w-32 sm:h-32 bg-green-500 rounded-full opacity-30 blur-3xl"></div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.2}>
            <div className="order-1 md:order-2">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6" style={{ fontFamily: 'Playfair Display SC, serif', textShadow: '0 0 30px rgba(34, 197, 94, 0.3)' }}>
                About Growth Nest Digital
              </h2>
              <p className="text-base sm:text-lg text-gray-300 mb-4 sm:mb-6 leading-relaxed" style={{ fontFamily: 'Poppins, sans-serif' }}>
                We are a passionate team of digital marketing experts dedicated to helping businesses 
                grow and thrive in the digital landscape. Our mission is to transform your online presence 
                into a powerful growth engine.
              </p>
              <p className="text-base sm:text-lg text-gray-300 mb-6 sm:mb-8 leading-relaxed" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Using cutting-edge digital strategies, innovative technologies, and deep industry expertise, 
                we help businesses of all sizes achieve their goals and reach new heights of success.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {features.map((feature, index) => (
                  <ScrollReveal key={feature.title} delay={0.3 + index * 0.1} direction="up">
                    <div className="flex gap-3 group p-4 rounded-xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-cyan-500/60 transition-all duration-300 hover:scale-105">
                      <div className="flex-shrink-0">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-green-500 flex items-center justify-center shadow-lg shadow-cyan-500/50 group-hover:scale-110 transition-transform duration-300">
                          <feature.icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-white mb-1 text-sm sm:text-base" style={{ fontFamily: 'Poppins, sans-serif' }}>
                          {feature.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-gray-400" style={{ fontFamily: 'Poppins, sans-serif' }}>
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}