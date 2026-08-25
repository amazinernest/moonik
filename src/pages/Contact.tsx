import React, { useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Sparkles, ExternalLink } from 'lucide-react';
import { ConsultationForm } from '../components/ConsultationForm';

export const Contact: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="w-full">
      {/* Header Banner */}
      <section className="bg-brand-dark text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-brand-primary text-xs font-semibold uppercase tracking-eyebrow">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Connect With Us</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight">
            Contact <span className="font-serif-italic font-normal text-brand-primary">Moonnik</span>
          </h1>

          <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            We are here to answer your questions, schedule consultations, and guide your journey toward wellness, learning, and research excellence.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20 lg:py-28 bg-brand-bg border-b border-brand-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Direct Info & Quick Action Cards */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="eyebrow-text">Reach Out Directly</span>
                <h2 className="text-3xl font-heading font-extrabold text-brand-dark mt-2">
                  Get in Touch Today
                </h2>
                <p className="text-sm text-brand-muted mt-2 leading-relaxed">
                  Choose your preferred contact channel. Our team responds promptly during regular business hours.
                </p>
              </div>

              {/* Direct Quick Action CTAs */}
              <div className="space-y-4">
                
                {/* Phone CTA */}
                <a
                  href="tel:+2347052177612"
                  className="p-6 rounded-2xl bg-white border border-brand-border hover:border-brand-primary/40 shadow-sm hover:shadow-md flex items-center justify-between group transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center group-hover:bg-brand-primary group-hover:text-white transition-colors">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs text-brand-muted uppercase font-bold tracking-wider">Call Us Direct</span>
                      <h4 className="text-base font-bold font-heading text-brand-dark group-hover:text-brand-primary transition-colors">
                        +234 705 217 7612
                      </h4>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-brand-muted group-hover:text-brand-primary" />
                </a>

                {/* WhatsApp CTA */}
                <a
                  href="https://wa.me/2347052177612"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-6 rounded-2xl bg-white border border-brand-border hover:border-[#25D366]/40 shadow-sm hover:shadow-md flex items-center justify-between group transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#25D366]/10 text-[#25D366] flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                      <MessageSquare className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs text-brand-muted uppercase font-bold tracking-wider">WhatsApp Instant Chat</span>
                      <h4 className="text-base font-bold font-heading text-brand-dark group-hover:text-[#25D366] transition-colors">
                        Chat on WhatsApp
                      </h4>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-brand-muted group-hover:text-[#25D366]" />
                </a>

                {/* Email CTA */}
                <a
                  href="mailto:moonnikconsult@gmail.com"
                  className="p-6 rounded-2xl bg-white border border-brand-border hover:border-brand-secondary/40 shadow-sm hover:shadow-md flex items-center justify-between group transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-secondaryLight text-brand-secondary flex items-center justify-center group-hover:bg-brand-secondary group-hover:text-white transition-colors">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs text-brand-muted uppercase font-bold tracking-wider">Email Us</span>
                      <h4 className="text-base font-bold font-heading text-brand-dark group-hover:text-brand-secondary transition-colors break-all">
                        moonnikconsult@gmail.com
                      </h4>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-brand-muted group-hover:text-brand-secondary" />
                </a>

              </div>

              {/* Office Details Card */}
              <div className="bg-white rounded-2xl p-6 border border-brand-border space-y-4">
                <h4 className="font-heading font-bold text-brand-dark text-base border-b border-brand-border pb-2">
                  Office Location & Operating Hours
                </h4>
                
                <div className="space-y-3 text-xs text-brand-muted">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-brand-dark">Location:</span>
                      <p>Ibadan, Oyo State, Nigeria</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-brand-dark">Working Hours:</span>
                      <p>Monday – Saturday: 9:00 AM – 6:00 PM</p>
                      <p>Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Custom Consultation Booking Form */}
            <div className="lg:col-span-7">
              <ConsultationForm />
            </div>

          </div>

        </div>
      </section>
    </main>
  );
};
