import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, Menu, X, ArrowRight, Calendar } from 'lucide-react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about-us' },
    { name: 'Services', path: '/services' },
    { name: 'Our Team', path: '/team' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Header Bar - Contact Info */}
      <div className="bg-brand-dark text-white/80 py-2.5 px-4 text-xs font-medium border-b border-white/10 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a 
              href="tel:+2347052177612" 
              className="flex items-center gap-2 hover:text-brand-primary transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-brand-primary" />
              <span>+234 705 217 7612</span>
            </a>
            <a 
              href="mailto:moonnikconsult@gmail.com" 
              className="flex items-center gap-2 hover:text-brand-primary transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-brand-primary" />
              <span>moonnikconsult@gmail.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4 text-white/60">
            <span>Location: Ibadan, Nigeria</span>
            <span>•</span>
            <span>Mon – Sat: 9:00 AM – 6:00 PM</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <nav 
        className={`w-full transition-all duration-300 ${
          isScrolled 
            ? 'glass-header shadow-premium border-b border-brand-border py-3' 
            : 'bg-white/95 border-b border-brand-border/60 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo Branding */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none">
            <img
              src="/moonnik-logo.jpg"
              alt="Moonnik Logo"
              className="h-12 w-auto object-contain rounded-lg group-hover:scale-105 transition-transform"
            />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors relative py-1 ${
                    isActive
                      ? 'text-brand-primary font-semibold'
                      : 'text-brand-dark/80 hover:text-brand-primary'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-primary rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Header Action Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/contact"
              className="btn-jurisvia-primary text-sm py-2.5 px-5"
            >
              <Calendar className="w-4 h-4 text-brand-primary" />
              <span>Book a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <div className="flex lg:hidden items-center gap-3">
            <Link
              to="/contact"
              className="text-xs font-semibold bg-brand-primary text-white px-3 py-2 rounded-full flex items-center gap-1 sm:hidden"
            >
              <span>Book</span>
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-brand-dark hover:bg-brand-subtle focus:outline-none transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[73px] bg-brand-dark/95 backdrop-blur-xl z-40 flex flex-col justify-between p-6 animate-fadeIn">
          <div className="flex flex-col space-y-4 pt-4">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-xl font-heading font-medium py-3 border-b border-white/10 flex items-center justify-between ${
                    isActive ? 'text-brand-primary font-bold pl-2' : 'text-white/90 hover:text-brand-primary'
                  }`}
                >
                  <span>{link.name}</span>
                  <ArrowRight className="w-5 h-5 opacity-60" />
                </Link>
              );
            })}
          </div>

          <div className="space-y-4 pb-8">
            <Link
              to="/contact"
              className="w-full btn-jurisvia-amber text-center justify-center py-3 text-base font-semibold"
            >
              <Calendar className="w-5 h-5" />
              <span>Book a Consultation</span>
            </Link>
            <div className="pt-4 border-t border-white/10 text-xs text-white/60 space-y-2">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-primary" /> +234 705 217 7612
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-primary" /> moonnikconsult@gmail.com
              </p>
              <p className="text-white/40">Ibadan, Nigeria</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
