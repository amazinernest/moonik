import React, { useState } from 'react';
import { teamData, type TeamMember } from '../data/team';
import { Sparkles, X, Award, CheckCircle2 } from 'lucide-react';

export const TeamSection: React.FC = () => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <section className="py-20 lg:py-28 bg-brand-bg border-b border-brand-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-secondaryLight border border-brand-secondary/20 text-brand-secondary text-xs font-semibold uppercase tracking-eyebrow">
            <Sparkles className="w-3.5 h-3.5 text-brand-primary" />
            <span>Dedicated Specialists</span>
          </div>

          <h2 className="heading-section font-heading font-extrabold text-brand-dark tracking-tight">
            Meet Our Consultant{' '}
            <span className="font-serif-italic font-normal text-brand-primary">Team</span>
          </h2>

          <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
            Seasoned doctoral consultants and specialists committed to illuminating your path toward personal, educational, and institutional growth.
          </p>
        </div>

        {/* Team Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamData.map((member) => (
            <div
              key={member.id}
              onClick={() => setSelectedMember(member)}
              className="jurisvia-card group bg-white rounded-3xl overflow-hidden border border-brand-border shadow-premium hover:shadow-premium-hover cursor-pointer flex flex-col justify-between"
            >
              {/* Photo Frame */}
              <div className="relative h-72 sm:h-80 overflow-hidden bg-brand-subtle">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                
                {/* Role Badge */}
                <div className="absolute top-4 left-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-brand-dark/80 text-white backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                    {member.roleTag}
                  </span>
                </div>
              </div>

              {/* Card Meta */}
              <div className="p-6 text-left flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-heading font-bold text-brand-dark group-hover:text-brand-primary transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-xs text-brand-muted font-medium mt-1">
                    {member.title}
                  </p>
                  <p className="text-xs text-brand-muted/90 mt-3 line-clamp-2 leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-brand-border/60 flex items-center justify-between text-xs text-brand-primary font-semibold">
                  <span>View Profile & Bio</span>
                  <span>→</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Team Member Profile Modal */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative border border-brand-border">
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-brand-subtle text-brand-dark hover:bg-brand-primary hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start text-left">
              <img
                src={selectedMember.image}
                alt={selectedMember.name}
                className="w-36 h-36 rounded-2xl object-cover object-top border-2 border-brand-border shadow-md"
              />
              <div className="flex-1 space-y-2">
                <span className="text-xs font-bold text-brand-primary uppercase tracking-wider bg-brand-primary/10 px-3 py-1 rounded-full">
                  {selectedMember.roleTag}
                </span>
                <h3 className="text-2xl font-heading font-bold text-brand-dark">
                  {selectedMember.name}
                </h3>
                <p className="text-sm font-medium text-brand-secondary">
                  {selectedMember.title}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-sm text-brand-muted leading-relaxed">
              <p>{selectedMember.bio}</p>

              <div>
                <h4 className="font-heading font-bold text-brand-dark text-base flex items-center gap-2 mb-2">
                  <Award className="w-4 h-4 text-brand-primary" /> Qualifications & Background
                </h4>
                <ul className="space-y-1.5 pl-2">
                  {selectedMember.qualifications.map((q, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-brand-dark">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-primary" /> {q}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-heading font-bold text-brand-dark text-base mb-2">
                  Areas of Expertise
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedMember.specialties.map((s, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-medium bg-brand-subtle text-brand-dark px-3 py-1 rounded-full border border-brand-border"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-brand-border flex justify-end">
              <button
                onClick={() => setSelectedMember(null)}
                className="btn-jurisvia-primary text-xs py-2.5 px-6"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
