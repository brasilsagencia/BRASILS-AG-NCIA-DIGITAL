export interface GMBBenefit {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface GMBFeature {
  name: string;
  included: boolean;
  highlighted?: boolean;
}

export interface GMBPlan {
  id: string;
  name: string;
  price: number;
  paymentType: 'one-time' | 'monthly';
  tag?: string;
  tagType?: 'popular' | 'premium' | 'none';
  features: string[];
  ctaText: string;
  description: string;
}

export interface GMBReview {
  id: string;
  author: string;
  role: string;
  businessType: string;
  rating: number;
  text: string;
  avatarUrl?: string;
  verified: boolean;
  date: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface NeighborhoodStats {
  name: string;
  searches: number;
  growth: number;
}
