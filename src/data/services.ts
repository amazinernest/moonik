export interface Service {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  heroHeadline: string;
  iconName: string;
  image: string;
  features: string[];
  benefits: string[];
  whoItIsFor: string[];
}

export const servicesData: Service[] = [
  {
    id: 'psychological-counseling',
    slug: 'psychological-counseling-services',
    number: '01',
    title: 'Psychological & Counseling Services',
    heroHeadline: 'Compassionate, Evidence-Based Mental Health & Emotional Care',
    shortDescription: 'Professional, confidential support to help individuals navigate emotional challenges, stress, anxiety, relationship issues, and personal growth.',
    fullDescription: 'Navigate life\'s challenges with professional guidance, empathy, and evidence-based care. Our licensed psychological consultants provide a safe, non-judgmental, and confidential environment where you can explore your thoughts, feelings, and life experiences. Whether dealing with grief, life transitions, burnout, or mental health concerns, we tailor every session around your personal journey.',
    iconName: 'Brain',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Individual Psychotherapy & Personal Counseling',
      'Couples & Family Relationship Counseling',
      'Stress, Anxiety & Mood Management',
      'Trauma-Informed & Emotional Healing Care',
      'Career Transition & Life Decision Guidance'
    ],
    benefits: [
      'Gain clarity and deeper emotional awareness',
      'Develop practical, long-term coping strategies',
      'Rebuild resilience and emotional stability',
      'Strengthen interpersonal relationships and communication'
    ],
    whoItIsFor: [
      'Individuals experiencing emotional distress or life transitions',
      'Couples seeking improved communication and healing',
      'Professionals managing workplace burnout and chronic stress',
      'Anyone pursuing self-discovery and personal empowerment'
    ]
  },
  {
    id: 'educational-training',
    slug: 'educational-training-support',
    number: '02',
    title: 'Educational Training & Support',
    heroHeadline: 'Customized Educational Programmes & Academic Mentorship',
    shortDescription: 'Practical learning and development programmes designed to strengthen skills, academic confidence, and organizational performance.',
    fullDescription: 'Unlock human potential through targeted educational workshops, capacity-building seminars, and individual learning support. We design and execute tailored training for students, educators, and institutional teams—fostering critical thinking, leadership, emotional intelligence, and peak intellectual achievement.',
    iconName: 'GraduationCap',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Institutional Staff & Teacher Training Seminars',
      'Student Academic Guidance & Study Skills Mastery',
      'Emotional Intelligence in Education Workshops',
      'Leadership & Mindset Development Programmes',
      'Curriculum Enrichment & Special Needs Consultation'
    ],
    benefits: [
      'Enhance organizational learning and employee capability',
      'Boost student confidence, study discipline, and focus',
      'Cultivate supportive educational environments',
      'Foster continuous professional growth and innovation'
    ],
    whoItIsFor: [
      'Educational institutions (primary, secondary, and tertiary)',
      'Students preparing for academic milestones or career transitions',
      'Teachers and educational administrators',
      'Corporate organizations seeking staff development'
    ]
  },
  {
    id: 'wellness-coaching',
    slug: 'wellness-coaching',
    number: '03',
    title: 'Wellness Coaching',
    heroHeadline: 'Holistic Wellbeing for Mind, Body, & Sustainable Habits',
    shortDescription: 'Personalized guidance that helps you build sustainable lifestyle habits, clarify your goals, and cultivate total mental and physical harmony.',
    fullDescription: 'Achieve lasting lifestyle transformation through integrative wellness coaching. True health encompasses mind, body, emotional clarity, and purpose. Our certified wellness coaches work closely with you to identify friction points, set actionable goals, and create balanced habits that nourish your mind and body every single day.',
    iconName: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Holistic Lifestyle & Habit Blueprint Design',
      'Stress Reduction & Mindfulness Practices',
      'Work-Life Balance & Energy Optimization',
      'Personal Goal Setting & Accountability Coaching',
      'Corporate Employee Wellness Initiatives'
    ],
    benefits: [
      'Sustain high energy levels and mental focus',
      'Establish health habits that stick for life',
      'Reduce physical symptoms of stress and exhaustion',
      'Align personal values with daily routines'
    ],
    whoItIsFor: [
      'Busy executives and entrepreneurs seeking balance',
      'Individuals recovering from physical or emotional burnout',
      'Organizations wanting to boost employee wellbeing and morale',
      'Anyone desiring holistic self-improvement'
    ]
  },
  {
    id: 'research-data-analysis',
    slug: 'research-data-analysis',
    number: '04',
    title: 'Research & Data Analysis',
    heroHeadline: 'Rigorous Empirical Research & Data-Driven Insights',
    shortDescription: 'Rigorous research methodologies, data analysis, and evidence-based insights for institutions, organizations, and independent researchers.',
    fullDescription: 'Make informed, high-impact decisions backed by meticulous research and sophisticated data analytical methodologies. Moonnik partners with academic institutions, NGOs, corporations, and social enterprise leaders to design studies, analyze complex qualitative and quantitative data, and distill evidence-based recommendations.',
    iconName: 'LineChart',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
    features: [
      'Quantitative & Qualitative Research Design',
      'Statistical Data Analysis (SPSS, R, NVivo)',
      'Institutional Impact Evaluation & Audits',
      'Psychometric Tool Design & Validation',
      'Report Writing, Synthesis & Strategic Guidance'
    ],
    benefits: [
      'Transform complex dataset into actionable insights',
      'Ensure research compliance and empirical precision',
      'Strengthen grant proposals and policy decisions',
      'Evaluate programme success with objective benchmarks'
    ],
    whoItIsFor: [
      'Academic researchers and postgraduate scholars',
      'Non-profit organizations and development agencies',
      'Corporate strategy departments',
      'Government agencies and educational boards'
    ]
  }
];
