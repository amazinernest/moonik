export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: 'Mental Health' | 'Wellness' | 'Education' | 'Personal Development' | 'Research';
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  image: string;
  content: string;
}

export const blogPostsData: BlogPost[] = [
  {
    id: '1',
    slug: 'breaking-the-stigma-why-seeking-counseling-is-a-sign-of-strength-not-weakness',
    title: 'Breaking the Stigma: Why Seeking Counseling Is a Sign of Strength, Not Weakness',
    category: 'Mental Health',
    date: '30 Sep 2025',
    readTime: '5 min read',
    author: 'Dr. Lawal Fausat Bukola',
    image: 'https://moonnik.org/wp-content/uploads/2025/09/rcyik4_aaww.jpg',
    excerpt: 'Despite growing awareness about mental health, there is still a persistent cultural stigma around seeking professional counseling. Understanding why seeking help demonstrates courage and resilience is key to personal growth.',
    content: `
      <p>Despite growing global awareness about mental health, there remains a persistent stigma around seeking counseling and psychological support. Many individuals suffer in silence, fearing that reaching out for professional help might be perceived as a sign of emotional vulnerability or failure.</p>
      
      <h3>Reframing Mental Health Support</h3>
      <p>In reality, acknowledging that you need support and taking proactive steps to engage a counselor requires immense courage, self-awareness, and personal strength. Just as we consult medical doctors for physical ailments, consulting a counselor for emotional and psychological challenges is an act of self-care and wisdom.</p>

      <h3>How Counseling Empowers You</h3>
      <ul>
        <li><strong>Provides Objective Clarity:</strong> A professional counselor offers an unbiased, non-judgmental space to process complex emotions.</li>
        <li><strong>Builds Practical Coping Mechanisms:</strong> Learn evidence-based techniques to manage anxiety, burnout, and daily stress.</li>
        <li><strong>Fosters Healthy Relationships:</strong> Enhance interpersonal communication and emotional intelligence.</li>
        <li><strong>Prevents Long-Term Burnout:</strong> Addressing mental health early prevents deep emotional distress and physical fatigue.</li>
      </ul>

      <blockquote>"Taking the first step toward counseling isn't giving up; it is deciding that your emotional health and future growth matter."</blockquote>

      <h3>Normalizing the Conversation</h3>
      <p>At Moonnik, we are committed to dismantling misconceptions surrounding mental health support across Nigeria and beyond. Counseling is not reserved for crisis moments—it is a powerful catalyst for ongoing self-improvement, emotional resilience, and peak performance.</p>
    `
  },
  {
    id: '2',
    slug: 'the-power-of-continuous-learning-why-professional-development-matters-at-every-career-stage',
    title: 'The Power of Continuous Learning: Why Professional Development Matters at Every Career Stage',
    category: 'Education',
    date: '30 Sep 2025',
    readTime: '6 min read',
    author: 'Dr. Adegunle Samad',
    image: 'https://moonnik.org/wp-content/uploads/2025/09/djwvzy4pkgu.jpg',
    excerpt: 'Learning doesn\'t stop with formal graduation. Embracing continuous professional development expands career longevity, adaptability, and personal intellectual fulfillment.',
    content: `
      <p>There is a common misconception that education is something confined to classrooms and formal academic degrees. In today's rapidly evolving global economy, continuous professional learning is the single most critical factor in sustained career success and intellectual vitality.</p>

      <h3>Why Continuous Upskilling Matters</h3>
      <p>Technology, industry standards, and workplace dynamics change constantly. Professionals who actively invest in expanding their knowledge stay competitive, adaptable, and confident when navigating career transitions.</p>

      <h3>Key Pillars of Personal & Professional Growth</h3>
      <ol>
        <li><strong>Mindset Shift:</strong> Moving from a fixed mindset to a growth-oriented curiosity.</li>
        <li><strong>Targeted Skill Acquisition:</strong> Identifying key competency gaps and enrolling in focused workshops or executive mentoring.</li>
        <li><strong>Interdisciplinary Thinking:</strong> Combining knowledge from psychology, leadership, and analytical research to solve complex problems.</li>
      </ol>

      <p>Whether you are an entry-level professional, an educator, or an executive leader, committing to lifelong learning opens doors to innovation and personal fulfillment.</p>
    `
  },
  {
    id: '3',
    slug: 'understanding-the-connection-between-mental-health-and-physical-wellness',
    title: 'Understanding the Connection Between Mental Health and Physical Wellness',
    category: 'Wellness',
    date: '30 Sep 2025',
    readTime: '4 min read',
    author: 'Dr. Bukola Akingbohungbe',
    image: 'https://moonnik.org/wp-content/uploads/2025/09/vxymirxr5ac.jpg',
    excerpt: 'The mind and body are fundamentally interconnected. Exploring how chronic stress impacts physical health—and how physical habits enhance mental wellness.',
    content: `
      <p>We often treat mental health and physical fitness as separate entities. However, scientific evidence confirms that the mind and body exist in a continuous reciprocal relationship.</p>

      <h3>The Biological Link</h3>
      <p>Unresolved psychological stress triggers physiological responses—releasing cortisol and adrenaline, altering gut health, increasing muscle tension, and disrupting sleep cycles. Conversely, regular movement, proper nutrition, and restorative sleep dramatically improve neurochemical balance and emotional wellbeing.</p>

      <h3>Integrative Wellness Strategies</h3>
      <ul>
        <li><strong>Mindful Movement:</strong> Engage in physical activities that bring joy rather than obligation.</li>
        <li><strong>Restorative Sleep Hygiene:</strong> Establish quiet pre-sleep routines to allow brain recovery.</li>
        <li><strong>Emotional Processing:</strong> Utilize counseling or journaling to prevent emotional stress from manifesting as somatic physical symptoms.</li>
      </ul>

      <p>At Moonnik, our holistic wellness coaching integrates mind-body practices to help clients achieve total harmony and vitality.</p>
    `
  }
];
