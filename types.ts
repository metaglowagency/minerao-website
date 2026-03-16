
export type Page = 'home' | 'microcement' | 'finishes' | 'products' | 'inspiration' | 'pro' | 'buy' | 'contact';
export type Language = 'en' | 'fr';

export interface NavItem {
  label: { en: string; fr: string };
  id: Page;
  subItems?: {
    title: { en: string; fr: string };
    items: { label: { en: string; fr: string }; href: string }[];
  }[];
}

export interface FinishCard {
  name: string;
  texture: string;
  useCase: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
}
