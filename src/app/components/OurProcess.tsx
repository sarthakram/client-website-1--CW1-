import { Lightbulb, Target, Rocket, TrendingUp } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export function OurProcess() {
  const steps = [
    {
      number: '01',
      icon: Lightbulb,
      title: 'Business Analysis',
      description: 'We understand your goals and audience',
      color: 'cyan',
    },
    {
      number: '02',
      icon: Target,
      title: 'Strategy Planning',
      description: 'We create a customised growth strategy',
      color: 'green',
    },
    {
      number: '03',
      icon: Rocket,
      title: 'Execution',
      description: 'SEO, Ads, Content and Website Improvements',
      color: 'cyan',
    },
    {
      number: '04',
      icon: TrendingUp,
      title: 'Growth Tracking',
      description: 'Data Analytics and Optimisation',
      color: 'green',
    },
  ];

  return (
    <section id="process" className="min-h-screen py-16 sm:py-20 px-4 sm:px-6 bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden flex items-center">
      {/* Background glow effects */}
      <div className="absolute top-20 right-10 w-64 h-64 sm:w-96 sm:h-96 bg-green-500 rounded-full opacity-10 blur-[120px]"></div>
      <div className="absolute bottom-20 left-10 w-64 h-64 sm:w-96 sm:h-96 bg-cyan-500 rounded-full opacity-10 blur-[120px]"></div>
      
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <ScrollReveal>
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display SC, serif', letterSpacing: '2px', textShadow: '0 0 30px rgba(34, 197, 94, 0.3)' }}>
              OUR PROCESS
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto" style={{ fontFamily: 'Poppins, sans-serif' }}>
              A proven 4-step methodology that drives real results
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {steps.map((step, index) => (
            <ScrollReveal key={index} delay={index * 0.15} direction="up">
              <div className="relative group">
                {/* Connecting line (desktop only) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-20 left-full w-full h-0.5 bg-gradient-to-r from-cyan-500/50 to-green-500/50 z-0"></div>
                )}
                
                <div className="relative z-10 p-6 sm:p-8 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-cyan-500/60 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20 h-full">
                  {/* Step number */}
                  <div className={`text-5xl sm:text-6xl font-bold mb-3 sm:mb-4 bg-gradient-to-r ${step.color === 'cyan' ? 'from-cyan-500 to-blue-500' : 'from-green-500 to-emerald-500'} bg-clip-text text-transparent`} style={{ fontFamily: 'Playfair Display SC, serif' }}>
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className={`inline-flex p-3 sm:p-4 rounded-xl bg-gradient-to-br ${step.color === 'cyan' ? 'from-cyan-500 to-blue-600' : 'from-green-500 to-emerald-600'} mb-3 sm:mb-4 shadow-lg ${step.color === 'cyan' ? 'shadow-cyan-500/50' : 'shadow-green-500/50'} group-hover:scale-110 transition-transform duration-300`}>
                    <step.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3" style={{ fontFamily: 'Playfair Display SC, serif' }}>
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-gray-400 leading-relaxed" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {step.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}