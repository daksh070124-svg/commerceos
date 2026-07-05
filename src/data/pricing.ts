export interface PricingPlan {
  name: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
}

export const pricingPlans: PricingPlan[] = [
  {
    name: 'Starter',
    price: '$0',
    cadence: '/ forever',
    description: 'For small teams getting their operations onto one platform.',
    features: [
      'Up to 3 team members',
      'Core analytics dashboard',
      '2 automation workflows',
      'Community support',
    ],
    cta: 'Start Free',
  },
  {
    name: 'Growth',
    price: '$79',
    cadence: '/ month',
    description: 'For scaling teams that need automation and integrations.',
    features: [
      'Up to 25 team members',
      'Unlimited dashboards',
      'Unlimited automations',
      'Amazon & Flipkart sync',
      'Priority support',
    ],
    highlighted: true,
    cta: 'Book Demo',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    cadence: 'contact sales',
    description: 'For organizations with complex operations and compliance needs.',
    features: [
      'Unlimited team members',
      'Dedicated infrastructure',
      'Custom AI model tuning',
      'SSO & audit logs',
      'White-glove onboarding',
    ],
    cta: 'Contact Us',
  },
];
