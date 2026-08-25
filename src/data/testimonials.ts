export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
}

export const testimonialsData: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah O.',
    role: 'Corporate Executive',
    quote: 'Moonnik helped me overcome anxiety, clarify my priorities, and build lasting tools for emotional resilience. Six months after starting counseling, I’m thriving in a new leadership role I love.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: '2',
    name: 'Thomas K.',
    role: 'Managing Director, Horizon Tech',
    quote: 'Moonnik’s tailored leadership training and wellness coaching boosted confidence, improved communication, and significantly strengthened team performance across our organization.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: '3',
    name: 'Dapo A.',
    role: 'Postgraduate Scholar',
    quote: 'Moonnik helped me build structured study skills, overcome stress and self-doubt, and develop lifelong habits. I’m now thriving in my academic research program.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: '4',
    name: 'Dr. Elizabeth M.',
    role: 'University Lecturer',
    quote: 'The research and data analysis support provided by Moonnik was exceptionally rigorous and precise. Their strategic insights elevated our project outcomes immensely.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80'
  }
];
