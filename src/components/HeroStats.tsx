import React from 'react';
import { Users, Award, BookOpen, HeartHandshake } from 'lucide-react';

export const HeroStats: React.FC = () => {
  const stats = [
    {
      icon: Users,
      value: '10,000+',
      label: 'Clients & Participants Supported',
      description: 'Across counseling, training & wellness programs'
    },
    {
      icon: Award,
      value: '98%',
      label: 'Client Satisfaction Rate',
      description: 'Based on post-session feedback & outcomes'
    },
    {
      icon: BookOpen,
      value: '4 Core',
      label: 'Integrated Service Pillars',
      description: 'Psychology, Education, Wellness & Research'
    },
    {
      icon: HeartHandshake,
      value: '100%',
      label: 'Confidential & Certified Care',
      description: 'Ethical standards by doctoral specialists'
    }
  ];

  return (
    <section className="bg-brand-dark text-white py-12 lg:py-16 relative overflow-hidden border-t border-b border-brand-darkCard">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div 
                key={index} 
                className={`pt-6 md:pt-0 ${index !== 0 ? 'md:pl-8' : ''} flex flex-col justify-between group`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl lg:text-4xl font-heading font-extrabold text-brand-primary tracking-tight group-hover:scale-105 transition-transform">
                    {stat.value}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-primary">
                    <IconComponent className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white font-heading">
                    {stat.label}
                  </h4>
                  <p className="text-xs text-white/60 mt-1 leading-relaxed">
                    {stat.description}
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
