export type BusinessType = 'retail' | 'restaurant' | 'cafe' | 'startup' | 'service';

export interface ServiceItem {
  id: string;
  title: string;
  category: 'it' | 'pos' | 'security' | 'cloud';
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  features: string[];
  idealFor: string;
  badge?: string;
}

export interface HardwareItem {
  id: string;
  name: string;
  category: 'terminal' | 'mobile' | 'printer' | 'scanner' | 'networking';
  subtitle: string;
  description: string;
  specs: { label: string; value: string }[];
  highlight: string;
  image?: string;
  ports: string[];
  warranty: string;
}

export interface CaseStudy {
  id: string;
  clientName: string;
  industry: string;
  businessSize: string;
  challenge: string;
  solution: string;
  results: string[];
  quote: string;
  author: string;
  role: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: 'it' | 'pos' | 'support' | 'pricing';
}

export interface QuoteFormData {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  businessType: BusinessType;
  primaryNeed: 'it_only' | 'pos_only' | 'both_bundle' | 'emergency';
  locationsCount: number;
  workstationsCount: number;
  posCount: number;
  timeframe: 'immediate' | '1_month' | 'planning';
  notes: string;
  estimatedBudget?: string;
}
