import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Phone, ArrowRight, Sparkles } from 'lucide-react';

export const CTASection: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-brand-dark text-white relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-secondary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-brand-primary text-xs font-semibold uppercase tracking-eyebrow">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Begin Your Transformation</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold tracking-tight leading-tight">
          Ready to Take the First Step Toward{' '}
          <span className="font-serif-italic font-normal text-brand-primary">Positive Growth?</span>
        </h2>

        <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
          Whether you're seeking psychological counseling, academic support, wellness coaching, or data research solutions, our team is ready to guide you.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            to="/contact"
            className="btn-jurisvia-amber text-base font-semibold py-4 px-8 w-full sm:w-auto justify-center"
          >
            <Calendar className="w-5 h-5" />
            <span>Book a Consultation</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <a
            href="tel:+2347052177612"
            className="btn-jurisvia-secondary bg-white/10 text-white border-white/20 hover:bg-white hover:text-brand-dark text-base font-semibold py-4 px-8 w-full sm:w-auto justify-center"
          >
            <Phone className="w-5 h-5 text-brand-primary" />
            <span>Call +234 705 217 7612</span>
          </a>
        </div>
      </div>
    </section>
  );
};
