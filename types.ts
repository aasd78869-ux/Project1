
export enum BookingStatus {
  PENDING = 'قيد الانتظار',
  CONFIRMED = 'تم التأكيد',
  CANCELLED = 'ملغي',
  COMPLETED = 'مكتمل'
}

export type Language = 'AR' | 'EN' | 'PH';

export interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  travelDate: string;
  travelersCount: number;
  specialRequests: string;
  packageType: string;
  totalPrice: number;
  status: BookingStatus;
  createdAt: string;
}

export interface Attraction {
  id: string;
  name: Record<Language, string>;
  description: Record<Language, string>;
  images: string[]; // مصفوفة لصور حقيقية متعددة
  location: Record<Language, string>;
  bestFor: Record<Language, string>;
  activities?: Record<Language, string[]>;
  category: 'ISLAND' | 'SHOPPING' | 'RESTAURANT' | 'ACTIVITY' | 'MANILA' | 'MARKET';
  city?: string;
  halal?: boolean;
  cuisine?: string;
}

export type ViewState = 'HOME' | 'BOOKING' | 'ISLANDS' | 'MANILA' | 'SHOPPING' | 'RESTAURANTS' | 'ACTIVITIES' | 'TRAVEL_INFO' | 'ABOUT_US' | 'PRIVACY_POLICY' | 'CURRENCY_CALC';
