import { PricingPlan } from '../types';

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free Traveler',
    price: 0,
    interval: 'month',
    level: 'free',
    features: [
      'Limited AI trip generation (3 per month)',
      'Basic travel guides',
      'Community blog access',
      'Save up to 5 destinations'
    ]
  },
  {
    id: 'pro',
    name: 'Pro Traveler',
    price: 9,
    interval: 'month',
    level: 'pro',
    stripePriceId: 'price_pro_monthly', // Placeholder, user will replace
    features: [
      'Unlimited AI itinerary generation',
      'Premium blog content',
      'AI Chatbot access (WanderBot)',
      'Unlimited saved destinations',
      'Ad-free experience'
    ]
  },
  {
    id: 'elite',
    name: 'Elite Explorer',
    price: 29,
    interval: 'month',
    level: 'elite',
    stripePriceId: 'price_elite_monthly', // Placeholder
    features: [
      'Personalized AI travel planning',
      'Priority 24/7 support',
      'Exclusive travel content & videos',
      'Early access to new features',
      'Custom travel recommendations'
    ]
  }
];
