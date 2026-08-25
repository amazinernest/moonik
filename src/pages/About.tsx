import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import { TeamSection } from '../components/TeamSection';
import { CTASection } from '../components/CTASection';

export const About: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="w-full">
      {/* Page Header / Hero Banner */}
      <section className="bg-brand-dark text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-brand-primary text-xs font-semibold uppercase tracking-eyebrow">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Discover Moonnik</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight">
            About <span className="font-serif-italic font-normal text-brand-primary">Moonnik</span>
          </h1>

          <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            Illuminating your path during every phase of life, education, health, and organizational achievement.
          </p>
        </div>
      </section>

      {/* Story & Philosophy Section */}
      <section className="py-20 lg:py-28 bg-white border-b border-brand-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-brand-bg">
                <img
                  src="https://moonnik.org/wp-content/uploads/2025/09/WhatsApp-Image-2025-09-29-at-07.09.25_006aa7f1.jpg"
                  alt="Dr. Lawal Fausat Bukola Founder Moonnik"
                  className="w-full h-[520px] object-cover object-top"
                />
              </div>
              <div className="absolute bottom-6 left-6 right-6 bg-brand-dark/95 text-white p-5 rounded-2xl backdrop-blur-md border border-white/10">
                <p className="text-xs font-serif-italic leading-relaxed">
                  "At Moonnik, we recognize that true transformation happens when mind, body, and purpose align."
                </p>
                <p className="text-xs font-bold text-brand-primary mt-2">
                  — Dr. Lawal Fausat Bukola, Founder & Lead Consultant
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6 text-left">
              <span className="eyebrow-text">Our Philosophy & Origin</span>
              
              <h2 className="heading-section font-heading font-extrabold text-brand-dark tracking-tight">
                A World Where Everyone Has Support to{' '}
                <span className="font-serif-italic font-normal text-brand-primary">Thrive</span>
              </h2>

              <div className="space-y-4 text-brand-muted text-base leading-relaxed">
                <p>
                  At Moonnik, we believe everyone has the capacity for growth and positive change. We built an organization that bridges psychological wellness, educational advancement, holistic health, and empirical research.
                </p>
                <p>
                  Our name reflects our philosophy—just as the moon goes through phases, so do we all experience cycles of growth, reflection, and renewal. We are here to illuminate your path during every phase of your journey, providing the support, tools, and insights you need to navigate challenges and celebrate victories.
                </p>
                <p>
                  What began as a vision to provide comprehensive, compassionate mental health support has evolved into a multi-faceted organization serving individuals, families, educational institutions, and businesses across Nigeria and beyond.
                </p>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-jurisvia-amber text-sm py-3 px-6">
                  <span>Book Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/services" className="btn-jurisvia-secondary text-sm py-3 px-6">
                  <span>Explore Services</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Team Grid */}
      <TeamSection />

      {/* Call to action */}
      <CTASection />
    </main>
  );
};
