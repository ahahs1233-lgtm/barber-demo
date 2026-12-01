export type TabId = 'home' | 'services' | 'barbers' | 'booking' | 'my-bookings';

export interface Service {
  id: string;
  name: string;
  description: string;
  durationMinutes: number;
  durationLabel: string;
  priceIQD: number;
  imageUrl: string;
  popular?: boolean;
}

export interface Barber {
  id: string;
  name: string;
  specialty: string;
  experienceYears: number;
  rating: number;
  reviewsCount: number;
  bio: string;
  imageUrl: string;
}

export interface GalleryPair {
  id: string;
  title: string;
  barberName: string;
  beforeUrl: string;
  afterUrl: string;
}

export interface Review {
  id: string;
  customerName: string;
  serviceName: string;
  rating: number;
  comment: string;
  dateLabel: string;
}

export interface Booking {
  id: string;
  referenceCode: string;
  serviceId: string;
  serviceName: string;
  priceIQD: number;
  durationLabel: string;
  barberId: string;
  barberName: string;
  dateIso: string; // YYYY-MM-DD
  dateLabel: string;
  timeSlot: string; // e.g. "16:30"
  timeLabel: string; // e.g. "04:30 م"
  customerName: string;
  customerPhone: string;
  createdAt: string;
}
