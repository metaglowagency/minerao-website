
export type Page = 'home' | 'microcement' | 'finishes' | 'products' | 'inspiration' | 'pro' | 'buy' | 'contact';

export interface NavItem {
  label: string;
  id: Page;
  subItems?: {
    title: string;
    items: { label: string; href: string }[];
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
