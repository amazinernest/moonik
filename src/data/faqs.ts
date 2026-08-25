export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const faqsData: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'How do I know which Moonnik service is right for me?',
    answer: 'We offer complimentary initial consultation discussions to help identify your specific goals and needs. Whether you require individual counseling, academic support, wellness habit building, or research assistance, we recommend the ideal service or integrated combination.'
  },
  {
    id: 'faq-2',
    category: 'Organizations',
    question: 'Do you work with organizations and institutions as well as individuals?',
    answer: 'Yes! Moonnik provides tailored solutions for individuals, couples, families, businesses, schools, non-profits, and corporate organizations across Nigeria and internationally.'
  },
  {
    id: 'faq-3',
    category: 'Services',
    question: 'Can I combine multiple services?',
    answer: 'Absolutely! Many of our clients benefit from combining services—such as pairing psychological counseling with wellness coaching, or combining educational training with research analysis. We design unified plans where services complement each other for maximum personal or institutional impact.'
  },
  {
    id: 'faq-4',
    category: 'Privacy',
    question: 'Are consultations and sessions strictly confidential?',
    answer: 'Yes. Confidentiality is a core ethical principle at Moonnik. All personal information, session discussions, and diagnostic insights are strictly private in accordance with professional psychological standards and legal regulations.'
  },
  {
    id: 'faq-5',
    category: 'Formats',
    question: 'What consultation formats do you offer (Online vs In-person)?',
    answer: 'We offer flexible session formats including in-person appointments at our Ibadan center, secure virtual video sessions via Zoom/Google Meet, and hybrid arrangements tailored around your location and daily schedule.'
  },
  {
    id: 'faq-6',
    category: 'Process',
    question: 'How does the consultation and onboarding process work?',
    answer: 'You start by filling out our online consultation request form or messaging us directly on WhatsApp (+234 705 217 7612). Our team connects with you within 24 hours to schedule your initial session, match you with a specialist, and outline your customized plan.'
  },
  {
    id: 'faq-7',
    category: 'Timeline',
    question: 'How long does a counseling or coaching process take?',
    answer: 'Timelines vary based on your personal objectives. Some clients achieve breakthrough clarity within 4 to 6 focused sessions, while others prefer ongoing bi-weekly growth support over several months.'
  }
];
