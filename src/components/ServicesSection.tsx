import React from 'react';
import { Link } from 'react-router-dom';
import { servicesData } from '../data/services';
import { Brain, GraduationCap, Sparkles, LineChart, ArrowUpRight } from 'lucide-react';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Brain,
  GraduationCap,
  Sparkles,
  LineChart,
};

export const ServicesSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-brand-bg relative border-b border-brand-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14 lg:mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-secondaryLight border border-brand-secondary/20 text-brand-secondary text-xs font-semibold uppercase tracking-eyebrow">
            <Sparkles className="w-3.5 h-3.5 text-brand-primary" />
            <span>Our Core Solutions</span>
          </div>

          <h2 className="heading-section font-heading font-extrabold text-brand-dark tracking-tight">
            Support Designed Around{' '}
            <span className="font-serif-italic font-normal text-brand-primary">
              Your Journey
            </span>
          </h2>

          <p className="text-lg text-brand-muted leading-relaxed">
            Integrated solutions for mental wellness, learning, personal development, and evidence-based decision-making tailored for individuals and organizations.
          </p>
        </div>

        {/* 4 Cards Grid (Jurisvia Card System) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicesData.map((service) => {
            const IconComponent = iconMap[service.iconName] || Brain;
            return (
              <div
                key={service.id}
                className="jurisvia-card group bg-white rounded-3xl p-8 lg:p-10 border border-brand-border shadow-premium hover:shadow-premium-hover flex flex-col justify-between relative overflow-hidden"
              >
                {/* Background Subtle Numbering Accent */}
                <span className="absolute -top-4 -right-2 text-7xl font-heading font-extrabold text-brand-subtle select-none pointer-events-none group-hover:text-brand-primary/10 transition-colors">
                  {service.number}
                </span>

                <div>
                  {/* Icon & Category Header */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-14 h-14 rounded-2xl bg-brand-secondaryLight border border-brand-secondary/20 flex items-center justify-center text-brand-secondary group-hover:bg-brand-primary group-hover:text-white transition-all duration-300">
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-mono font-bold text-brand-muted uppercase tracking-wider bg-brand-subtle px-3 py-1 rounded-full">
                      Pillar {service.number}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-heading font-bold text-brand-dark group-hover:text-brand-primary transition-colors mb-3">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-brand-muted text-base leading-relaxed mb-8">
                    {service.shortDescription}
                  </p>
                </div>

                {/* Card Footer / CTA */}
                <div className="pt-6 border-t border-brand-border flex items-center justify-between">
                  <Link
                    to={`/services#${service.slug}`}
                    className="text-sm font-semibold text-brand-dark group-hover:text-brand-primary flex items-center gap-2 transition-colors"
                  >
                    <span>Explore Service</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Link>

                  <div className="w-8 h-8 rounded-full bg-brand-subtle group-hover:bg-brand-primary/10 text-brand-dark group-hover:text-brand-primary flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
