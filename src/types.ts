export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  category: 'grooming' | 'products' | 'hygiene';
  iconName: string;
  image: string;
  highlights: string[];
  popular?: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  petName: string;
  petType: string;
  rating: number;
  date: string;
  comment: string;
  avatarBg: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

export interface BookingState {
  petType: 'cao' | 'gato';
  petSize: 'pequeno' | 'medio' | 'grande';
  serviceType: 'banho' | 'tosa' | 'combo' | 'hidratacao';
  transportNeeded: boolean;
  notes: string;
}
