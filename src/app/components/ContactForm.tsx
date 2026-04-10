import { useState } from 'react';
import { Send } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    businessType: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for reaching out! We will get back to you shortly.');
    setFormData({ name: '', email: '', businessType: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="min-h-screen py-16 sm:py-20 px-4 sm:px-6 bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden flex items-center">
      {/* Background glow effects */}
      <div className="absolute top-20 left-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-cyan-500 rounded-full opacity-10 blur-[120px]"></div>
      <div className="absolute bottom-20 right-1/4 w-64 h-64 sm:w-96 sm:h-96 bg-green-500 rounded-full opacity-10 blur-[120px]"></div>
      
      <div className="max-w-3xl mx-auto relative z-10 w-full">
        <ScrollReveal>
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display SC, serif', letterSpacing: '2px', textShadow: '0 0 30px rgba(6, 182, 212, 0.3)' }}>
              GET IN TOUCH
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-400" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Let's start growing your business together
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2} direction="up">
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 p-6 sm:p-8 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 shadow-2xl shadow-cyan-500/10">
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-white mb-2 font-medium text-sm sm:text-base" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg backdrop-blur-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/50 transition-all duration-300 text-sm sm:text-base"
                placeholder="Your full name"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              />
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-white mb-2 font-medium text-sm sm:text-base" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg backdrop-blur-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/50 transition-all duration-300 text-sm sm:text-base"
                placeholder="your.email@example.com"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              />
            </div>

            {/* Business Type Field */}
            <div>
              <label htmlFor="businessType" className="block text-white mb-2 font-medium text-sm sm:text-base" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Business Type *
              </label>
              <select
                id="businessType"
                name="businessType"
                value={formData.businessType}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg backdrop-blur-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/50 transition-all duration-300 text-sm sm:text-base"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                <option value="" className="bg-gray-900">Select your business type</option>
                <option value="ecommerce" className="bg-gray-900">E-commerce</option>
                <option value="saas" className="bg-gray-900">SaaS</option>
                <option value="local" className="bg-gray-900">Local Business</option>
                <option value="startup" className="bg-gray-900">Startup</option>
                <option value="enterprise" className="bg-gray-900">Enterprise</option>
                <option value="agency" className="bg-gray-900">Agency</option>
                <option value="other" className="bg-gray-900">Other</option>
              </select>
            </div>

            {/* Message Field */}
            <div>
              <label htmlFor="message" className="block text-white mb-2 font-medium text-sm sm:text-base" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 rounded-lg backdrop-blur-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/50 transition-all duration-300 resize-none text-sm sm:text-base"
                placeholder="Tell us about your project and goals..."
                style={{ fontFamily: 'Poppins, sans-serif' }}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 sm:py-4 bg-gradient-to-r from-cyan-500 to-green-500 text-white rounded-lg hover:from-cyan-400 hover:to-green-400 transition-all duration-300 font-semibold text-base sm:text-lg flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/50 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/60"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              <Send className="w-4 h-4 sm:w-5 sm:h-5" />
              Submit
            </button>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}