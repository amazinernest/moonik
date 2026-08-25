import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Calendar, Clock, User, Mail, Phone, Sparkles } from 'lucide-react';

export const ConsultationForm: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    contactMethod: 'WhatsApp',
    service: 'Psychological & Counseling Services',
    preferredDate: '',
    preferredTime: 'Morning (9AM - 12PM)',
    format: 'In-person',
    description: '',
    additionalNotes: ''
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic Validation
    if (!formData.fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 8) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }
    if (!formData.preferredDate) {
      setErrorMsg('Please select a preferred consultation date.');
      return;
    }

    setLoading(true);

    // Simulate quick processing then construct WhatsApp link
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);

      // Construct formatted WhatsApp message
      const whatsappText = `Hello Moonnik, I would like to request a consultation.

*Consultation Request Details:*
• *Name:* ${formData.fullName.trim()}
• *Email:* ${formData.email.trim()}
• *Phone:* ${formData.phone.trim()}
• *Preferred Contact:* ${formData.contactMethod}
• *Service Required:* ${formData.service}
• *Preferred Date:* ${formData.preferredDate}
• *Preferred Time:* ${formData.preferredTime}
• *Format:* ${formData.format}
${formData.description ? `• *Brief Focus:* ${formData.description.trim()}\n` : ''}${formData.additionalNotes ? `• *Additional Notes:* ${formData.additionalNotes.trim()}\n` : ''}`;

      const encodedMessage = encodeURIComponent(whatsappText);
      const whatsappUrl = `https://wa.me/2347052177612?text=${encodedMessage}`;

      // Open WhatsApp in new tab after 1.2s delay for seamless UX
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
      }, 1200);

    }, 800);
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-10 border border-brand-border shadow-premium relative">
      
      {/* Success View */}
      {success ? (
        <div className="text-center py-12 space-y-6 animate-fadeIn">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-heading font-bold text-brand-dark">
            Consultation Request Received!
          </h3>
          <p className="text-sm text-brand-muted max-w-md mx-auto leading-relaxed">
            Thank you <span className="font-semibold text-brand-dark">{formData.fullName}</span>. Your details have been submitted. Opening WhatsApp automatically to connect directly with our consultation desk...
          </p>
          <div className="pt-4">
            <a
              href={`https://wa.me/2347052177612?text=${encodeURIComponent(`Hello Moonnik, I submitted a consultation request for ${formData.fullName}.`)}`}
              target="_blank"
              rel="noreferrer"
              className="btn-jurisvia-amber text-sm font-semibold py-3 px-8"
            >
              <span>Click Here if WhatsApp didn't open</span>
            </a>
          </div>
          <button
            onClick={() => setSuccess(false)}
            className="text-xs text-brand-muted hover:underline mt-4 block mx-auto"
          >
            Submit another request
          </button>
        </div>
      ) : (
        /* Form View */
        <form onSubmit={handleSubmit} className="space-y-6 text-left">
          
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-brand-primary" />
            <h3 className="text-xl font-heading font-bold text-brand-dark">
              Book Your Confidential Consultation
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-brand-muted">
            Fill out the form below. Our team will reach out within 24 hours or you can connect instantly via WhatsApp.
          </p>

          {/* Validation Error Alert */}
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2 animate-fadeIn">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Grid Rows */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            
            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold text-brand-dark uppercase tracking-wider mb-2">
                Full Name <span className="text-brand-primary">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g. Dr. Jane Doe"
                  className="w-full pl-10 pr-4 py-3 bg-brand-bg border border-brand-border rounded-xl text-sm text-brand-dark focus:outline-none focus:border-brand-primary transition-colors"
                />
                <User className="w-4 h-4 text-brand-muted absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-brand-dark uppercase tracking-wider mb-2">
                Email Address <span className="text-brand-primary">*</span>
              </label>
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-4 py-3 bg-brand-bg border border-brand-border rounded-xl text-sm text-brand-dark focus:outline-none focus:border-brand-primary transition-colors"
                />
                <Mail className="w-4 h-4 text-brand-muted absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-xs font-semibold text-brand-dark uppercase tracking-wider mb-2">
                Phone Number (WhatsApp) <span className="text-brand-primary">*</span>
              </label>
              <div className="relative">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+234 800 000 0000"
                  className="w-full pl-10 pr-4 py-3 bg-brand-bg border border-brand-border rounded-xl text-sm text-brand-dark focus:outline-none focus:border-brand-primary transition-colors"
                />
                <Phone className="w-4 h-4 text-brand-muted absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* Preferred Contact Method */}
            <div>
              <label className="block text-xs font-semibold text-brand-dark uppercase tracking-wider mb-2">
                Preferred Contact Method
              </label>
              <select
                name="contactMethod"
                value={formData.contactMethod}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-brand-bg border border-brand-border rounded-xl text-sm text-brand-dark focus:outline-none focus:border-brand-primary transition-colors"
              >
                <option value="WhatsApp">WhatsApp Message</option>
                <option value="Phone Call">Direct Phone Call</option>
                <option value="Email">Email Communication</option>
              </select>
            </div>

            {/* Service Required */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-brand-dark uppercase tracking-wider mb-2">
                Service Required <span className="text-brand-primary">*</span>
              </label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-brand-bg border border-brand-border rounded-xl text-sm text-brand-dark focus:outline-none focus:border-brand-primary transition-colors font-medium"
              >
                <option value="Psychological & Counseling Services">Psychological & Counseling Services</option>
                <option value="Educational Training & Support">Educational Training & Support</option>
                <option value="Wellness Coaching">Wellness Coaching</option>
                <option value="Research & Data Analysis">Research & Data Analysis</option>
                <option value="Integrated Multi-Service Consultation">Integrated Multi-Service Consultation</option>
              </select>
            </div>

            {/* Preferred Date */}
            <div>
              <label className="block text-xs font-semibold text-brand-dark uppercase tracking-wider mb-2">
                Preferred Date <span className="text-brand-primary">*</span>
              </label>
              <div className="relative">
                <input
                  type="date"
                  name="preferredDate"
                  value={formData.preferredDate}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full pl-10 pr-4 py-3 bg-brand-bg border border-brand-border rounded-xl text-sm text-brand-dark focus:outline-none focus:border-brand-primary transition-colors"
                />
                <Calendar className="w-4 h-4 text-brand-muted absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* Preferred Time */}
            <div>
              <label className="block text-xs font-semibold text-brand-dark uppercase tracking-wider mb-2">
                Preferred Time
              </label>
              <div className="relative">
                <select
                  name="preferredTime"
                  value={formData.preferredTime}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-brand-bg border border-brand-border rounded-xl text-sm text-brand-dark focus:outline-none focus:border-brand-primary transition-colors"
                >
                  <option value="Morning (9AM - 12PM)">Morning (9:00 AM - 12:00 PM)</option>
                  <option value="Afternoon (12PM - 3PM)">Afternoon (12:00 PM - 3:00 PM)</option>
                  <option value="Late Afternoon (3PM - 6PM)">Late Afternoon (3:00 PM - 6:00 PM)</option>
                </select>
                <Clock className="w-4 h-4 text-brand-muted absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* Consultation Format */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-brand-dark uppercase tracking-wider mb-2">
                Consultation Format
              </label>
              <div className="grid grid-cols-3 gap-3">
                {['In-person', 'Online (Virtual)', 'Hybrid'].map((fmt) => (
                  <label
                    key={fmt}
                    className={`flex items-center justify-center p-3 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                      formData.format === fmt
                        ? 'bg-brand-primary text-white border-brand-primary shadow-sm'
                        : 'bg-brand-bg border-brand-border text-brand-dark hover:border-brand-primary/40'
                    }`}
                  >
                    <input
                      type="radio"
                      name="format"
                      value={fmt}
                      checked={formData.format === fmt}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <span>{fmt}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Brief Description */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-brand-dark uppercase tracking-wider mb-2">
                What would you like help with? (Brief Description)
              </label>
              <div className="relative">
                <textarea
                  name="description"
                  rows={3}
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Share a brief overview of your goals or challenges..."
                  className="w-full p-4 bg-brand-bg border border-brand-border rounded-xl text-sm text-brand-dark focus:outline-none focus:border-brand-primary transition-colors"
                />
              </div>
            </div>

          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-jurisvia-amber text-base font-semibold py-4 justify-center shadow-lg disabled:opacity-50"
            >
              {loading ? (
                <span className="animate-pulse">Processing Consultation Request...</span>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Request Consultation</span>
                </>
              )}
            </button>
            <p className="text-[11px] text-brand-muted text-center mt-2">
              Instant WhatsApp redirect upon submission to +234 705 217 7612
            </p>
          </div>

        </form>
      )}

    </div>
  );
};
