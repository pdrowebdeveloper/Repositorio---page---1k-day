export interface Character {
  id: string;
  name: string;
  description?: string;
  imageUrl: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  iconName: 'book' | 'video' | 'gift' | 'star' | 'download' | 'clock';
}

export interface Testimonial {
  id: string;
  name: string;
  instagram: string;
  rating: number;
  content: string;
  avatarUrl: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
