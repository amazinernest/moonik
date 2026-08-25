import React from 'react';
import { Layers, ShieldCheck, UserCheck, Heart } from 'lucide-react';

export const WhyMoonnikSection: React.FC = () => {
  const principles = [
    {
      icon: Layers,
      title: 'Integrated Approach',
      description: 'We recognize that psychological wellbeing, educational advancement, personal development, and professional growth are deeply interconnected.'
    },
    {
      icon: ShieldCheck,
      title: 'Evidence-Based Practice',
      description: 'Our work is grounded in empirical research, established clinical methodologies, and continuously evolving professional standards.'
    },
    {
      icon: UserCheck,
      title: 'Personalized Support',
      description: 'Every person and institution has unique needs. Our services are custom-tailored around your specific circumstances and aspirations.'
    },
    {
      icon: Heart,
      title: 'Compassionate Expertise',
      description: 'We combine rigorous doctoral-level expertise with genuine empathy, total confidentiality, and deep respect for your journey.'
    }
  ];

  return (
    <section className="py-20 lg:py-28 bg-white border-b border-brand-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="eyebrow-text">Our Core Philosophy</span>
          <h2 className="heading-section font-heading font-extrabold text-brand-dark tracking-tight">
            Why People & Organizations{' '}
            <span className="font-serif-italic font-normal text-brand-primary">Choose Moonnik</span>
          </h2>
          <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
            Built on trust, empirical excellence, and a passion for human transformation.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {principles.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={index}
                className="bg-brand-bg rounded-2xl p-8 border border-brand-border/80 hover:border-brand-primary/40 hover:bg-white transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center mb-6">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-brand-dark mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
