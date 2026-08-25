import React, { useEffect } from 'react';
import { Hero } from '../components/Hero';
import { HeroStats } from '../components/HeroStats';
import { AboutSection } from '../components/AboutSection';
import { ServicesSection } from '../components/ServicesSection';
import { WhyMoonnikSection } from '../components/WhyMoonnikSection';
import { TeamSection } from '../components/TeamSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { FAQSection } from '../components/FAQSection';
import { BlogSection } from '../components/BlogSection';
import { CTASection } from '../components/CTASection';

export const Home: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="w-full">
      <Hero />
      <HeroStats />
      <AboutSection />
      <ServicesSection />
      <WhyMoonnikSection />
      <TeamSection />
      <TestimonialsSection />
      <FAQSection />
      <BlogSection />
      <CTASection />
    </main>
  );
};
