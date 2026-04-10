import { Check, Zap } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export function Pricing() {
  const plans = [
    {
      name: 'Starter',
      price: '$999',
      period: '/month',
      description: 'Perfect for small businesses getting started',
      features: [
        'Basic SEO Optimization',
        'Social Media Management (2 platforms)',
        'Monthly Analytics Report',
        'Email Support',
        '5 Blog Posts/Month',
      ],
      color: 'cyan',
      popular: false,
    },
    {
      name: 'Growth',
      price: '$2,499',
      period: '/month',
      description: 'Ideal for growing businesses',
      features: [
        'Advanced SEO Strategy',
        'Social Media Management (4 platforms)',
        'Weekly Analytics Reports',
        'Priority Support',
        '12 Blog Posts/Month',
        'Google Ads Management',
        'Conversion Optimization',
      ],
      color: 'green',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: '$5,999',
      period: '/month',
      description: 'For established businesses seeking maximum growth',
      features: [
        'Comprehensive SEO Domination',
        'Full Social Media Suite (All platforms)',
        'Real-time Analytics Dashboard',
        'Dedicated Account Manager',
        'Unlimited Content Creation',
        'Multi-channel Ad Campaigns',
        'Custom Website Development',
        'Brand Strategy Consulting',
      ],
      color: 'cyan',
      popular: false,
    },
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="min-h-screen py-16 sm:py-20 px-4 sm:px-6 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden flex items-center">
      {/* Background effects */}
      <div className="absolute top-0 left-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-cyan-500 rounded-full opacity-10 blur-[120px]"></div>
      <div className="absolute bottom-0 right-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-green-500 rounded-full opacity-10 blur-[120px]"></div>
      
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <ScrollReveal>
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display SC, serif', textShadow: '0 0 30px rgba(6, 182, 212, 0.3)' }}>
              Pricing Plans
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Choose the perfect plan to accelerate your business growth
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {plans.map((plan, index) => (
            <ScrollReveal key={index} delay={index * 0.1} direction="up">
              <div className={`relative p-6 sm:p-8 rounded-2xl backdrop-blur-xl transition-all duration-300 hover:scale-105 h-full flex flex-col ${
                plan.popular
                  ? 'bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-2 border-green-500/50 shadow-2xl shadow-green-500/30'
                  : 'bg-white/5 border border-white/10 hover:border-cyan-500/60 hover:shadow-2xl hover:shadow-cyan-500/20'
              }`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-3 sm:px-4 py-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full text-white text-xs sm:text-sm font-semibold flex items-center gap-1 shadow-lg shadow-green-500/50" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    <Zap className="w-3 h-3 sm:w-4 sm:h-4" />
                    Most Popular
                  </div>
                )}

                {/* Plan name */}
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2" style={{ fontFamily: 'Playfair Display SC, serif', letterSpacing: '1px' }}>
                  {plan.name.toUpperCase()}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base text-gray-400 mb-4 sm:mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mb-4 sm:mb-6">
                  <span className={`text-4xl sm:text-5xl font-bold bg-gradient-to-r ${plan.color === 'cyan' ? 'from-cyan-400 to-blue-400' : 'from-green-400 to-emerald-400'} bg-clip-text text-transparent`} style={{ fontFamily: 'Playfair Display SC, serif' }}>
                    {plan.price}
                  </span>
                  <span className="text-gray-400 text-base sm:text-lg" style={{ fontFamily: 'Poppins, sans-serif' }}>
                    {plan.period}
                  </span>
                </div>

                {/* Features */}
                <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 flex-grow">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2 sm:gap-3">
                      <Check className={`w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 mt-0.5 ${plan.color === 'cyan' ? 'text-cyan-400' : 'text-green-400'}`} />
                      <span className="text-sm sm:text-base text-gray-300" style={{ fontFamily: 'Poppins, sans-serif' }}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  onClick={scrollToContact}
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 text-sm sm:text-base ${
                    plan.popular
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-400 hover:to-emerald-400 shadow-lg shadow-green-500/50 hover:shadow-2xl hover:shadow-green-500/60'
                      : 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:from-cyan-400 hover:to-blue-400 shadow-lg shadow-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/60'
                  }`}
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Get Started
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}