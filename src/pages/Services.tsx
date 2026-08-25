import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { servicesData } from '../data/services';
import { Brain, GraduationCap, Sparkles, LineChart, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ConsultationForm } from '../components/ConsultationForm';
import { CTASection } from '../components/CTASection';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Brain,
  GraduationCap,
  Sparkles,
  LineChart,
};

export const Services: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <main className="w-full">
      {/* Header Banner */}
      <section className="bg-brand-dark text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-brand-primary text-xs font-semibold uppercase tracking-eyebrow">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Comprehensive Solutions</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight">
            Our <span className="font-serif-italic font-normal text-brand-primary">Services</span>
          </h1>

          <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            Integrated solutions for mental wellness, learning development, personal coaching, and evidence-based decision making.
          </p>
        </div>
      </section>

      {/* Services List Detail Sections */}
      <section className="py-20 lg:py-28 bg-brand-bg space-y-20 border-b border-brand-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {servicesData.map((service, index) => {
            const IconComponent = iconMap[service.iconName] || Brain;
            const isEven = index % 2 === 0;

            return (
              <div
                key={service.id}
                id={service.slug}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white rounded-3xl p-8 sm:p-12 border border-brand-border shadow-premium scroll-mt-28`}
              >
                {/* Image Frame */}
                <div className={`lg:col-span-5 ${isEven ? '' : 'lg:order-last'}`}>
                  <div className="relative rounded-2xl overflow-hidden shadow-lg border-2 border-brand-border">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-80 sm:h-96 object-cover hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4 bg-brand-dark/80 text-white font-mono font-bold text-xs px-3.5 py-1.5 rounded-full backdrop-blur-md">
                      Pillar {service.number}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-7 space-y-6 text-left">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
                      {service.title}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-brand-dark">
                    {service.heroHeadline}
                  </h2>

                  <p className="text-base text-brand-muted leading-relaxed">
                    {service.fullDescription}
                  </p>

                  {/* Key Features */}
                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider">
                      Key Highlights & Features:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-brand-dark font-medium">
                      {service.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-brand-primary shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 flex items-center gap-4">
                    <Link
                      to="/contact"
                      className="btn-jurisvia-amber text-xs py-3 px-6 font-semibold"
                    >
                      <span>Book This Service</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* Booking Form Component */}
      <section className="py-20 lg:py-28 bg-white border-b border-brand-border/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="eyebrow-text">Take The First Step</span>
            <h2 className="heading-section font-heading font-extrabold text-brand-dark mt-2">
              Book Your Service Session
            </h2>
          </div>
          <ConsultationForm />
        </div>
      </section>

      <CTASection />
    </main>
  );
};
