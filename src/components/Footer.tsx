import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-white border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Column 1: Brand & Logo */}
          <div className="lg:col-span-2 space-y-4 pr-4">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/moonnik-logo.jpg"
                alt="Moonnik Logo"
                className="h-14 w-auto object-contain rounded-xl border border-white/20"
              />
            </Link>

            <p className="text-sm text-white/70 leading-relaxed">
              Empowering Growth, Transforming Lives. Connecting psychological wellness, educational advancement, holistic health, and evidence-based research.
            </p>

            <div className="text-xs text-white/50 space-y-1 pt-2">
              <p>Just as the moon moves through phases, we illuminate your path during every stage of growth.</p>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-base text-white border-b border-white/10 pb-2">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link to="/" className="hover:text-brand-primary transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about-us" className="hover:text-brand-primary transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-brand-primary transition-colors">Services</Link>
              </li>
              <li>
                <Link to="/team" className="hover:text-brand-primary transition-colors">Meet Our Team</Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-brand-primary transition-colors">Blog & Insights</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brand-primary transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Core Services */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-base text-white border-b border-white/10 pb-2">
              Our Services
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link to="/services#psychological-counseling-services" className="hover:text-brand-primary transition-colors">
                  Psychological & Counseling
                </Link>
              </li>
              <li>
                <Link to="/services#educational-training-support" className="hover:text-brand-primary transition-colors">
                  Educational Training & Support
                </Link>
              </li>
              <li>
                <Link to="/services#wellness-coaching" className="hover:text-brand-primary transition-colors">
                  Wellness Coaching
                </Link>
              </li>
              <li>
                <Link to="/services#research-data-analysis" className="hover:text-brand-primary transition-colors">
                  Research & Data Analysis
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-base text-white border-b border-white/10 pb-2">
              Get in Touch
            </h4>
            <ul className="space-y-2.5 text-xs text-white/70">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                <span>Ibadan, Nigeria</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-primary shrink-0" />
                <a href="tel:+2347052177612" className="hover:text-brand-primary transition-colors">+234 705 217 7612</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-primary shrink-0" />
                <a href="mailto:moonnikconsult@gmail.com" className="hover:text-brand-primary transition-colors">moonnikconsult@gmail.com</a>
              </li>
              <li className="flex items-start gap-2 pt-1 text-[11px] text-white/50">
                <Clock className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                <span>Mon – Sat: 9:00 AM – 6:00 PM<br />Sunday: Closed</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
          <p>© 2026 Moonnik. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link to="/contact" className="hover:text-white transition-colors">Book Consultation</Link>
            <Link to="/about-us" className="hover:text-white transition-colors">Privacy & Ethics</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};
