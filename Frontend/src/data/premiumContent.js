export const premiumPlans = [
  {
    id: 'free',
    name: 'Free',
    icon: 'shield',
    price: '₹0',
    priceNote: 'forever',
    description: 'Get started with essential misinformation verification tools.',
    features: [
      'Manual text verification',
      'URL verification',
      'Basic verification results',
      'English, Hindi and Bengali language support',
      'Access to verification history',
      'Basic explanation of results',
    ],
    cta: 'Current Plan',
    accent: '#4f8a76',
    bgcolor: '#e8fbf3',
    border: '#c9eddd',
  },
  {
    id: 'premium',
    name: 'KnowIT Premium',
    icon: 'premium',
    badge: 'Recommended',
    price: 'Pricing Coming Soon',
    priceNote: 'No payment options are live yet',
    description: 'Get more detailed insights and enhanced verification capabilities.',
    features: [
      'Everything included in the Free plan',
      'More verification opportunities',
      'Detailed result explanations',
      'Enhanced verification insights',
      'Advanced analysis features (Coming Soon)',
      'Extended verification history',
      'Future premium features as they become available',
    ],
    cta: 'Upgrade to Premium',
    accent: '#6f7fe0',
    bgcolor: '#eef0ff',
    border: '#d9d7fb',
  },
];

export const comparisonRows = [
  { feature: 'Manual Verification', free: 'Included', premium: 'Included' },
  { feature: 'URL Verification', free: 'Included', premium: 'Included' },
  { feature: 'Multilingual Support', free: 'Included', premium: 'Included' },
  { feature: 'Basic Results', free: 'Included', premium: 'Included' },
  { feature: 'Detailed Explanations', free: 'Basic', premium: 'Enhanced' },
  { feature: 'Verification History', free: 'Standard', premium: 'Extended' },
  { feature: 'Advanced Analysis', free: 'Not Available Yet', premium: 'Coming Soon' },
];

export const premiumBenefits = [
  {
    id: 'insights',
    title: 'Deeper Insights',
    text: 'Understand more about the content you analyse.',
    icon: 'insights',
    bgcolor: '#eef0ff',
    color: '#6f7fe0',
  },
  {
    id: 'verification',
    title: 'Enhanced Verification',
    text: 'Explore more advanced verification capabilities as they become available.',
    icon: 'verified',
    bgcolor: '#e8fbf3',
    color: '#4f8a76',
  },
  {
    id: 'organisation',
    title: 'Better Organisation',
    text: 'Keep track of your verification activity with extended history.',
    icon: 'history',
    bgcolor: '#eaf8ff',
    color: '#4f7ea6',
  },
  {
    id: 'improvements',
    title: 'Continuous Improvements',
    text: 'Get access to future premium features as KnowIT develops.',
    icon: 'sparkle',
    bgcolor: '#fff7e2',
    color: '#a8894f',
  },
];

export const premiumFaqs = [
  {
    question: 'Is KnowIT Free available?',
    answer: 'Yes. KnowIT offers a free plan that provides access to essential manual verification features.',
  },
  {
    question: 'What is included in KnowIT Premium?',
    answer:
      'Premium is intended to provide enhanced verification insights, detailed explanations and additional features as they become available.',
  },
  {
    question: 'Can I subscribe right now?',
    answer: 'Premium subscriptions and payment functionality are not available yet. Stay tuned for updates.',
  },
  {
    question: 'Will my free account stop working when Premium launches?',
    answer: 'No. The free plan will continue to provide access to its included features.',
  },
  {
    question: 'When will Premium be available?',
    answer: 'We will announce availability and pricing when the Premium plan is ready.',
  },
];

export const premiumDialog = {
  title: 'KnowIT Premium is coming soon!',
  body: 'Subscription and payment options will be announced shortly.',
};

export const premiumDisclaimer =
  'Premium is a preview in this frontend build. Subscription, payment and advanced analysis features are not operational yet, and no payment details are collected.';
