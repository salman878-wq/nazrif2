import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { NAV_LINKS } from '../constants';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <a href="#" className={`font-display font-bold text-2xl md:text-3xl tracking-wider ${
              isScrolled ? 'text-pink-600' : 'text-white shadow-black drop-shadow-md'
            }`}>
              NAZRIF <span className="text-xs block font-sans font-light tracking-[0.3em]">SALON & ACADEMY</span>
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className={`font-sans text-sm font-medium uppercase tracking-wide transition-colors hover:text-pink-400 ${
                  isScrolled ? 'text-gray-800' : 'text-white hover:text-pink-200 drop-shadow-sm'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a href="#booking">
              <button className="bg-pink-600 text-white px-6 py-2 rounded-full font-serif hover:bg-pink-700 transition-all shadow-lg shadow-pink-500/30">
                Book Now
              </button>
            </a>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`${isScrolled ? 'text-gray-800' : 'text-white'}`}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute w-full bg-white shadow-xl transition-all duration-300 ease-in-out overflow-hidden ${mobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 pt-2 pb-8 space-y-2 flex flex-col items-center">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-pink-600 hover:bg-pink-50"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#booking"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-4 w-full text-center bg-pink-600 text-white px-3 py-3 rounded-md font-medium"
          >
            Book Appointment
          </a>
        </div>
      </div>
    </nav>
  );
};