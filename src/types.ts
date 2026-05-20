export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  category: 'Adventure' | 'Beaches' | 'Mountains' | 'Budget Travel' | 'Luxury';
  destination: string;
  lat?: number;
  lng?: number;
  imageUrl: string;
  createdAt: number;
  likes: string[]; // array of userIds
  commentsCount: number;
  isAiGenerated: boolean;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: 'user' | 'admin';
  savedPosts: string[];
  bio?: string;
  plan: 'free' | 'pro' | 'elite';
  subscriptionStatus?: 'active' | 'canceled' | 'past_due';
  subscriptionId?: string;
  customerStripeId?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  interval: 'month' | 'year';
  features: string[];
  level: 'free' | 'pro' | 'elite';
  stripePriceId?: string;
}

export interface Itinerary {
  id: string;
  userId: string;
  destination: string;
  duration: string;
  activities: {
    day: number;
    title: string;
    description: string;
  }[];
  createdAt: number;
}
