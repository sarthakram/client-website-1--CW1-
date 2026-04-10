import image_8a59b120b43cf85b65f593028a84b11abbbfa4c4 from 'figma:asset/8a59b120b43cf85b65f593028a84b11abbbfa4c4.png'
import { Mail, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black text-white py-12 sm:py-16 px-4 sm:px-6 border-t border-cyan-500/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-12 mb-8 sm:mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src={image_8a59b120b43cf85b65f593028a84b11abbbfa4c4} 
                alt="GrowthNest Digital Logo"
                className="h-8 sm:h-10"
              />
            </div>
            <p className="text-gray-400 leading-relaxed text-sm sm:text-base" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Empowering businesses to thrive in the digital world through innovative marketing strategies and solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4 text-cyan-400" style={{ fontFamily: 'Playfair Display SC, serif' }}>
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-cyan-400 transition-all duration-300 hover:translate-x-1 inline-block text-sm sm:text-base"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-cyan-400 transition-all duration-300 hover:translate-x-1 inline-block text-sm sm:text-base"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('process')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-cyan-400 transition-all duration-300 hover:translate-x-1 inline-block text-sm sm:text-base"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Process
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-cyan-400 transition-all duration-300 hover:translate-x-1 inline-block text-sm sm:text-base"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Pricing
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-cyan-400 transition-all duration-300 hover:translate-x-1 inline-block text-sm sm:text-base"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  About
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4 text-cyan-400" style={{ fontFamily: 'Playfair Display SC, serif' }}>
              Get in Touch
            </h3>
            <div className="space-y-4">
              <a
                href="mailto:hello@growthnestdigital.com"
                className="flex items-center gap-3 text-gray-400 hover:text-cyan-400 transition-all duration-300 group text-sm sm:text-base"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                <div className="p-2 rounded-lg bg-gray-800 group-hover:bg-cyan-600 group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-cyan-500/50">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span className="break-all">hello@growthnestdigital.com</span>
              </a>

              {/* Social Media */}
              <div>
                <p className="text-xs sm:text-sm text-gray-400 mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  Follow us on social media
                </p>
                <div className="flex gap-3">
                  <a
                    href="#"
                    className="p-2 rounded-lg bg-gray-800 hover:bg-cyan-600 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-cyan-500/50"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                  <a
                    href="#"
                    className="p-2 rounded-lg bg-gray-800 hover:bg-cyan-600 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-cyan-500/50"
                    aria-label="Twitter"
                  >
                    <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                  <a
                    href="#"
                    className="p-2 rounded-lg bg-gray-800 hover:bg-cyan-600 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-cyan-500/50"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                  <a
                    href="#"
                    className="p-2 rounded-lg bg-gray-800 hover:bg-green-500 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-green-500/50"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 sm:pt-8 border-t border-gray-800 text-center text-gray-400 text-xs sm:text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>
          <p>&copy; 2026 Growth Nest Digital. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}