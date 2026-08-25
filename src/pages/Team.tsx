import React, { useEffect } from 'react';
import { TeamSection } from '../components/TeamSection';
import { Sparkles } from 'lucide-react';
import { CTASection } from '../components/CTASection';

export const Team: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="w-full">
      {/* Banner */}
      <section className="bg-brand-dark text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-brand-primary text-xs font-semibold uppercase tracking-eyebrow">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Consultant Specialists</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight">
            Our <span className="font-serif-italic font-normal text-brand-primary">Team</span>
          </h1>

          <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            Meet the experienced doctoral consultants driving Moonnik's evidence-based psychological support, training, wellness, and research initiatives.
          </p>
        </div>
      </section>

      <TeamSection />
      
      <CTASection />
    </main>
  );
};
