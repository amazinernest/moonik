export interface TeamMember {
  id: string;
  name: string;
  title: string;
  roleTag: string;
  bio: string;
  qualifications: string[];
  specialties: string[];
  image: string;
}

export const teamData: TeamMember[] = [
  {
    id: 'dr-bukola-lawal',
    name: 'Dr. Lawal Fausat Bukola',
    title: 'Lead Consultant & Founder',
    roleTag: 'Lead Consultant',
    bio: 'Dr. Lawal Fausat Bukola is a distinguished consultant, researcher, and clinical practitioner dedicated to transforming psychological wellness, education, and research in Nigeria and internationally. Her visionary leadership drives Moonnik\'s commitment to evidence-based practice and compassionate care.',
    qualifications: ['Ph.D. in Counseling Psychology', 'Licensed Mental Health Consultant', 'Senior Research Fellow'],
    specialties: ['Clinical Supervision', 'Institutional Strategy', 'Counseling Psychology', 'Holistic Wellness'],
    image: 'https://moonnik.org/wp-content/uploads/2025/09/WhatsApp-Image-2025-09-29-at-07.09.25_006aa7f1.jpg'
  },
  {
    id: 'dr-adegunle-samad',
    name: 'Dr. Adegunle Samad',
    title: 'Consultant — Educational & Research Specialist',
    roleTag: 'Consultant',
    bio: 'Dr. Adegunle Samad brings vast expertise in educational development, pedagogical strategy, and quantitative research methodologies. He designs transformative training models for educational institutions and leads strategic research initiatives.',
    qualifications: ['Ph.D. in Educational Measurement', 'Certified Academic Coach'],
    specialties: ['Educational Support', 'Data Analysis', 'Curriculum Design', 'Youth Mentorship'],
    image: 'https://moonnik.org/wp-content/uploads/2025/10/Sam1.png'
  },
  {
    id: 'dr-bukola-akingbohungbe',
    name: 'Dr. Bukola Akingbohungbe',
    title: 'Consultant — Wellness & Counseling Specialist',
    roleTag: 'Consultant',
    bio: 'Dr. Bukola Akingbohungbe specializes in stress management, mind-body health, and family relationship counseling. Her compassionate, person-centered approach empowers clients to navigate personal challenges and achieve long-term balance.',
    qualifications: ['Ph.D. in Applied Psychology', 'Certified Wellness Strategist'],
    specialties: ['Wellness Coaching', 'Relationship Therapy', 'Stress Resilience', 'Mindfulness'],
    image: '/dr-bukola-akingbohungbe.jpg'
  },
  {
    id: 'dr-ernest-okpako',
    name: 'Dr. Ernest Okpako',
    title: 'Consultant — Psychological Services Specialist',
    roleTag: 'Consultant',
    bio: 'Dr. Ernest Okpako is an experienced psychological practitioner focused on cognitive-behavioral strategies, emotional health intervention, and organizational psychology. He helps clients build emotional resilience and professional excellence.',
    qualifications: ['Ph.D. in Clinical & Organizational Psychology', 'Licensed Therapist'],
    specialties: ['Cognitive Therapy', 'Workplace Mental Health', 'Behavioral Science', 'Executive Counseling'],
    image: 'https://moonnik.org/wp-content/uploads/2025/10/WhatsApp-Image-2025-10-10-at-19.24.53_f13a4525.jpg'
  }
];
