import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import { Menu, X, ArrowUpRight, ShieldCheck, User } from 'lucide-react';

export default function Navbar({ activeView, setActiveView }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', view: 'landing' },
    { name: 'Services', href: '#services', view: 'landing' },
    { name: 'About', href: '#about', view: 'landing' },
    { name: 'Portfolio', href: '#portfolio', view: 'landing' },
    { name: 'Testimonials', href: '#testimonials', view: 'landing' },
    { name: 'Contact', href: '#contact', view: 'landing' },
  ];

  const handleLinkClick = (href, view) => {
    setIsOpen(false);
    setActiveView(view);
    
    if (view === 'landing') {
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'glass-panel py-3 shadow-lg' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div onClick={() => handleLinkClick('#home', 'landing')}>
            <Logo size="md" variant="horizontal" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.href, link.view)}
                className={`text-sm font-medium tracking-wide transition-colors duration-300 hover:text-yofs-blue-neon ${
                  activeView === 'landing' ? 'text-gray-300' : 'text-gray-400'
                }`}
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              onClick={() => handleLinkClick('#portal', 'dashboard')}
              className={`flex items-center space-x-1.5 px-4 py-2 rounded-full border border-white/10 hover:border-yofs-blue-neon hover:bg-yofs-blue/10 transition-all duration-300 text-xs font-semibold tracking-wider uppercase ${
                activeView === 'dashboard' ? 'bg-yofs-blue/20 border-yofs-blue-neon text-yofs-blue-neon' : 'text-gray-300'
              }`}
            >
              <User size={14} />
              <span>Client Portal</span>
            </button>
            
            <button
              onClick={() => handleLinkClick('#booking', 'booking')}
              className="flex items-center space-x-1 px-4 py-2 rounded-full bg-gradient-to-r from-yofs-blue to-yofs-blue-dark text-white hover:from-yofs-blue-neon hover:to-yofs-blue hover:shadow-[0_0_15px_rgba(56,189,248,0.4)] transition-all duration-300 text-xs font-bold tracking-wider uppercase"
            >
              <span>Book consultation</span>
              <ArrowUpRight size={14} />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-slate-900 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden glass-panel border-t border-white/10 mt-2 mx-4 rounded-2xl overflow-hidden shadow-2xl animate-fade-in">
          <div className="px-4 pt-4 pb-6 space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.href, link.view)}
                className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
              >
                {link.name}
              </button>
            ))}
            <div className="pt-4 border-t border-white/5 space-y-3">
              <button
                onClick={() => handleLinkClick('#portal', 'dashboard')}
                className="flex items-center justify-center w-full space-x-2 px-4 py-3 rounded-lg border border-white/10 text-gray-300 hover:bg-white/5 text-sm font-semibold"
              >
                <User size={16} />
                <span>Client Portal</span>
              </button>
              <button
                onClick={() => handleLinkClick('#booking', 'booking')}
                className="flex items-center justify-center w-full space-x-2 px-4 py-3 rounded-lg bg-yofs-blue text-white hover:bg-yofs-blue-dark text-sm font-bold"
              >
                <span>Book Consultation</span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
