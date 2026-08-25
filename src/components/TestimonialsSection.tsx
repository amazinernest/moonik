import React, { useState } from 'react';
import { testimonialsData } from '../data/testimonials';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const current = testimonialsData[activeIndex];

  return (
    <section className="py-20 lg:py-28 bg-white border-b border-brand-border/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Intro Header */}
          <div className="lg:col-span-5 space-y-6">
            <span className="eyebrow-text">Client Testimonials</span>
            
            <h2 className="heading-section font-heading font-extrabold text-brand-dark tracking-tight">
              What Our Clients{' '}
              <span className="font-serif-italic font-normal text-brand-primary">Share</span>
            </h2>

            <p className="text-base text-brand-muted leading-relaxed">
              The true measure of our impact lies in the transformations we witness every day. Our clients come to us during various phases of their journey—seeking clarity, pursuing growth, and developing lifelong tools for success.
            </p>

            {/* Slider Controls */}
            <div className="flex items-center gap-4 pt-4">
              <button
                onClick={prevSlide}
                className="w-12 h-12 rounded-full border border-brand-border bg-brand-bg hover:bg-brand-primary hover:text-white hover:border-brand-primary flex items-center justify-center transition-colors shadow-sm"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="w-12 h-12 rounded-full border border-brand-border bg-brand-bg hover:bg-brand-primary hover:text-white hover:border-brand-primary flex items-center justify-center transition-colors shadow-sm"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <span className="text-xs font-mono text-brand-muted ml-2">
                {activeIndex + 1} / {testimonialsData.length}
              </span>
            </div>
          </div>

          {/* Right Column - Featured Testimonial Card */}
          <div className="lg:col-span-7">
            <div className="bg-brand-bg rounded-3xl p-8 sm:p-12 border border-brand-border shadow-premium relative transition-all duration-500">
              <Quote className="w-12 h-12 text-brand-primary/20 mb-6" />

              {/* Star Rating */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Quote Text */}
              <blockquote className="text-lg sm:text-xl text-brand-dark font-heading font-medium leading-relaxed mb-8">
                "{current.quote}"
              </blockquote>

              {/* Author Metadata */}
              <div className="flex items-center gap-4 pt-6 border-t border-brand-border">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md"
                />
                <div>
                  <h4 className="font-heading font-bold text-brand-dark text-base">
                    {current.name}
                  </h4>
                  <p className="text-xs text-brand-muted">
                    {current.role}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
