import image_34ede9a9ecc278cec58c4c758d1a9ec00874fdcc from 'figma:asset/34ede9a9ecc278cec58c4c758d1a9ec00874fdcc.png'
import image_8691cc4db174646bf83a5cdc545e2908ba7c8e91 from 'figma:asset/8691cc4db174646bf83a5cdc545e2908ba7c8e91.png'
import { TrendingUp, Menu, X } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-gray-900/95 backdrop-blur-sm shadow-lg shadow-cyan-500/10 z-50 border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 sm:gap-3">
            <ImageWithFallback
              src={image_8691cc4db174646bf83a5cdc545e2908ba7c8e91}
              alt="GrowthNest Digital Logo Icon"
              className="h-[45px] w-[45px] sm:h-[60px] sm:w-[60px] object-cover rounded-lg"
            />
            <ImageWithFallback
              src={image_34ede9a9ecc278cec58c4c758d1a9ec00874fdcc}
              alt="GrowthNest Digital Name"
              className="h-[25px] sm:h-[35px] object-contain"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-gray-300 hover:text-cyan-400 transition-all duration-300 hover:scale-105 text-sm lg:text-base"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-gray-300 hover:text-cyan-400 transition-all duration-300 hover:scale-105 text-sm lg:text-base"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('process')}
              className="text-gray-300 hover:text-cyan-400 transition-all duration-300 hover:scale-105 text-sm lg:text-base"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Process
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="text-gray-300 hover:text-cyan-400 transition-all duration-300 hover:scale-105 text-sm lg:text-base"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Pricing
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-300 hover:text-cyan-400 transition-all duration-300 hover:scale-105 text-sm lg:text-base"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-4 lg:px-6 py-2 bg-gradient-to-r from-cyan-500 to-green-500 text-white rounded-lg hover:from-cyan-400 hover:to-green-400 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-cyan-500/50 text-sm lg:text-base"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Contact
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-cyan-400 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pt-4 pb-2 border-t border-cyan-500/20 mt-4">
            <div className="flex flex-col gap-3">
              <button
                onClick={() => scrollToSection('home')}
                className="text-gray-300 hover:text-cyan-400 transition-all duration-300 py-2 text-left"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-gray-300 hover:text-cyan-400 transition-all duration-300 py-2 text-left"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('process')}
                className="text-gray-300 hover:text-cyan-400 transition-all duration-300 py-2 text-left"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Process
              </button>
              <button
                onClick={() => scrollToSection('pricing')}
                className="text-gray-300 hover:text-cyan-400 transition-all duration-300 py-2 text-left"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Pricing
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-gray-300 hover:text-cyan-400 transition-all duration-300 py-2 text-left"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-green-500 text-white rounded-lg hover:from-cyan-400 hover:to-green-400 transition-all duration-300 text-center mt-2"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Contact
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}