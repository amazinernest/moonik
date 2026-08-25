import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-white border-b border-brand-border/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Editorial Asymmetrical Image Composition */}
          <div className="lg:col-span-5 relative">
            <div className="relative">
              {/* Main Photo Frame of Dr. Lawal Fausat Bukola */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-brand-bg">
                <img
                  src="https://moonnik.org/wp-content/uploads/2025/09/WhatsApp-Image-2025-09-29-at-07.09.25_006aa7f1.jpg"
                  alt="Dr. Lawal Fausat Bukola - Lead Consultant Moonnik"
                  className="w-full h-[480px] lg:h-[540px] object-cover object-top hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-header border border-white/40 shadow-lg">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-brand-primary block">
                    Lead Consultant & Founder
                  </span>
                  <h4 className="text-base font-heading font-extrabold text-brand-dark mt-0.5">
                    Dr. Lawal Fausat Bukola
                  </h4>
                  <p className="text-xs text-brand-muted mt-1">
                    Ph.D. Counseling Psychology • Senior Research Specialist
                  </p>
                </div>
              </div>

              {/* Floating Quote Badge Accent */}
              <div className="absolute -bottom-6 -right-6 max-w-xs bg-brand-primary text-white p-5 rounded-2xl shadow-xl hidden sm:block border-2 border-white">
                <p className="text-xs font-serif-italic leading-relaxed">
                  "Just as the moon goes through phases, we all experience cycles of growth, reflection, and renewal."
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Editorial Copy & Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-secondaryLight border border-brand-secondary/20 text-brand-secondary text-xs font-semibold uppercase tracking-eyebrow">
              <Sparkles className="w-3.5 h-3.5 text-brand-primary" />
              <span>About Moonnik</span>
            </div>

            <h2 className="heading-section font-heading font-extrabold text-brand-dark tracking-tight">
              Growth Begins With the{' '}
              <span className="font-serif-italic font-normal text-brand-primary">Right Support</span>
            </h2>

            <div className="space-y-4 text-brand-muted text-base lg:text-lg leading-relaxed">
              <p>
                At Moonnik, we recognize that true transformation happens when mind, body, and purpose align. Founded on the core belief that every individual and institution possesses the capacity for positive change, we bridge psychological wellness, educational advancement, holistic health, and empirical research.
              </p>
              <p>
                Our name reflects our foundational philosophy—just as the moon moves gracefully through phases, so do human lives experience cycles of reflection, learning, and renewal. We illuminate your path during every phase of your journey, providing evidence-based tools, warm compassionate care, and actionable insights.
              </p>
            </div>

            {/* Core Values List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-brand-dark font-medium">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-primary shrink-0" />
                <span>Psychological & Mental Wellness</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-primary shrink-0" />
                <span>Custom Educational Training</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-primary shrink-0" />
                <span>Integrative Wellness Coaching</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-primary shrink-0" />
                <span>Empirical Research & Analysis</span>
              </div>
            </div>

            {/* Action Link */}
            <div className="pt-4">
              <Link
                to="/about-us"
                className="btn-jurisvia-primary text-base py-3 px-6"
              >
                <span>Learn More About Moonnik</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
