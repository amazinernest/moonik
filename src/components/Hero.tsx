import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Heart, Sparkles, CheckCircle2 } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-b from-white via-brand-bg to-brand-subtle/50 pt-8 pb-16 lg:pt-14 lg:pb-24 overflow-hidden border-b border-brand-border/40">
      {/* Background Decorative Gradient Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/5 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-brand-secondary/5 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 lg:space-y-8 text-left">
            {/* Eyebrow Label */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-secondaryLight border border-brand-secondary/20 text-brand-secondary text-xs font-semibold uppercase tracking-eyebrow">
              <Sparkles className="w-3.5 h-3.5 text-brand-primary" />
              <span>Welcome to Moonnik</span>
            </div>

            {/* Editorial Heading */}
            <h1 className="heading-hero font-heading font-extrabold text-brand-dark tracking-tight">
              Empowering Growth.{' '}
              <span className="block mt-1 font-serif-italic font-normal text-brand-primary">
                Transforming Lives.
              </span>
            </h1>

            {/* Supporting Subtitle */}
            <p className="text-lg sm:text-xl text-brand-muted max-w-2xl font-normal leading-relaxed">
              Evidence-based psychological support, targeted educational training, holistic wellness coaching, and empirical research services designed to help individuals and organizations thrive across every phase of life.
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link
                to="/contact"
                className="btn-jurisvia-amber text-base font-medium py-3.5 px-7 shadow-lg"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/services"
                className="btn-jurisvia-secondary text-base font-medium py-3.5 px-7"
              >
                <span>Explore Our Services</span>
              </Link>
            </div>

            {/* Trust Micro Indicators */}
            <div className="pt-6 border-t border-brand-border/80 grid grid-cols-3 gap-4 sm:gap-6 text-xs text-brand-muted font-medium">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-primary shrink-0" />
                <span>100% Confidential</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-brand-primary shrink-0" />
                <span>Compassionate Care</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-primary shrink-0" />
                <span>Evidence-Based</span>
              </div>
            </div>
          </div>

          {/* Right Hero Image Composition (Jurisvia Editorial Grid) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Image Frame */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                <img
                  src="/counseling-session-hero.jpg"
                  alt="Professional Counseling Session at Moonnik"
                  className="w-full h-[440px] sm:h-[520px] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 via-transparent to-transparent" />
              </div>

              {/* Floating Counter Card Accent */}
              <div className="absolute -top-6 -left-6 bg-brand-dark text-white p-4 rounded-2xl shadow-xl hidden sm:flex items-center gap-3 border border-white/10">
                <div className="w-10 h-10 rounded-xl bg-brand-primary/20 text-brand-primary flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-lg font-bold font-heading text-white">10K+</div>
                  <div className="text-[11px] text-white/70">Lives Impacted</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
