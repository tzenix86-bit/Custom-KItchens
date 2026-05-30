export type ActiveSection = 'home' | 'collections' | 'about' | 'projects' | 'contact';

export interface KitchenOption {
  id: string;
  name: string;
  category: 'countertop' | 'cabinet' | 'hardware' | 'lighting';
  color: string;
  textureClass: string;
  description: string;
  badgeAccent: string;
}

export interface CollectionItem {
  id: string;
  title: string;
  category: 'minimalist' | 'warm-classic' | 'modern-oak' | 'industrial';
  description: string;
  material: string;
  colorPalette: string[];
  imageUrl: string;
  features: string[];
}

export interface BookingForm {
  name: string;
  email: string;
  phone: string;
  stylePreference: string;
  timeline: string;
  budget: string;
  details: string;
}
