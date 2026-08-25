import React, { useState } from 'react';
import { faqsData } from '../data/faqs';
import { Plus, Minus, HelpCircle } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(faqsData[0].id);

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-20 lg:py-28 bg-brand-bg border-b border-brand-border/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-secondaryLight border border-brand-secondary/20 text-brand-secondary text-xs font-semibold uppercase tracking-eyebrow">
            <HelpCircle className="w-3.5 h-3.5 text-brand-primary" />
            <span>Frequently Asked Questions</span>
          </div>

          <h2 className="heading-section font-heading font-extrabold text-brand-dark tracking-tight">
            Have Questions?{' '}
            <span className="font-serif-italic font-normal text-brand-primary">We Have Answers</span>
          </h2>

          <p className="text-base text-brand-muted leading-relaxed">
            Everything you need to know about our psychological counseling, educational support, wellness coaching, and consultation process.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqsData.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen 
                    ? 'bg-white border-brand-primary/40 shadow-md' 
                    : 'bg-white/80 border-brand-border hover:border-brand-border/80'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full py-5 px-6 sm:px-8 text-left flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-heading font-bold text-brand-dark pr-2">
                    {faq.question}
                  </span>
                  <div 
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen ? 'bg-brand-primary text-white' : 'bg-brand-subtle text-brand-dark'
                    }`}
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 sm:px-8 pb-6 text-sm sm:text-base text-brand-muted leading-relaxed border-t border-brand-border/40 pt-4 animate-fadeIn">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
