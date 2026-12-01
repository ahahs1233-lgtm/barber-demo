import { Booking } from '../types';

const BOOKINGS_STORAGE_KEY = 'alfares_bookings_v1';
const INITIALIZED_STORAGE_KEY = 'alfares_initialized_v1';

const ARABIC_DAYS = [
  'الأحد',
  'الاثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
  'السبت',
];

const ARABIC_MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

export function getTodayIso(): string {
  const now = new Date();
  return toLocalDateIso(now);
}

export function toLocalDateIso(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getNextSevenDays(): {
  iso: string;
  dayName: string;
  dayNumber: number;
  monthName: string;
  fullLabel: string;
  isToday: boolean;
}[] {
  const result = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const iso = toLocalDateIso(d);
    const dayName = i === 0 ? 'اليوم' : i === 1 ? 'غداً' : ARABIC_DAYS[d.getDay()];
    const dayNumber = d.getDate();
    const monthName = ARABIC_MONTHS[d.getMonth()];
    const fullLabel = `${ARABIC_DAYS[d.getDay()]}، ${dayNumber} ${monthName}`;
    result.push({
      iso,
      dayName,
      dayNumber,
      monthName,
      fullLabel,
      isToday: i === 0,
    });
  }
  return result;
}

function getDemoInitialBookings(): Booking[] {
  const days = getNextSevenDays();
  const today = days[0];
  const tomorrow = days[1];

  return [
    {
      id: 'demo-1',
      referenceCode: 'FR-4821',
      serviceId: 'haircut-beard',
      serviceName: 'قص + ذقن',
      priceIQD: 12000,
      durationLabel: '45 دقيقة',
      barberId: 'barber-zaid',
      barberName: 'زيد العراقي',
      dateIso: today.iso,
      dateLabel: today.fullLabel,
      timeSlot: '16:30',
      timeLabel: '04:30 م',
      customerName: 'علي حسين الدليمي',
      customerPhone: '0770 412 8910',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'demo-2',
      referenceCode: 'FR-4822',
      serviceId: 'groom-package',
      serviceName: 'باقة العريس',
      priceIQD: 50000,
      durationLabel: '90 دقيقة',
      barberId: 'barber-karar',
      barberName: 'كرار المنصور',
      dateIso: today.iso,
      dateLabel: today.fullLabel,
      timeSlot: '18:30',
      timeLabel: '06:30 م',
      customerName: 'يوسف طارق العاني',
      customerPhone: '0781 904 2211',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'demo-3',
      referenceCode: 'FR-4823',
      serviceId: 'haircut',
      serviceName: 'قص شعر',
      priceIQD: 8000,
      durationLabel: '30 دقيقة',
      barberId: 'barber-mustafa',
      barberName: 'مصطفى الربيعي',
      dateIso: today.iso,
      dateLabel: today.fullLabel,
      timeSlot: '19:30',
      timeLabel: '07:30 م',
      customerName: 'محمد عادل الراوي',
      customerPhone: '0771 330 5642',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'demo-4',
      referenceCode: 'FR-4824',
      serviceId: 'facial-care',
      serviceName: 'عناية بالوجه',
      priceIQD: 15000,
      durationLabel: '35 دقيقة',
      barberId: 'barber-zaid',
      barberName: 'زيد العراقي',
      dateIso: tomorrow.iso,
      dateLabel: tomorrow.fullLabel,
      timeSlot: '17:30',
      timeLabel: '05:30 م',
      customerName: 'باسم كريم الشمري',
      customerPhone: '0780 618 7734',
      createdAt: new Date().toISOString(),
    },
  ];
}

export function loadBookings(): Booking[] {
  try {
    const initialized = localStorage.getItem(INITIALIZED_STORAGE_KEY);
    const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);

    if (!initialized && !raw) {
      const seeded = getDemoInitialBookings();
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(seeded));
      localStorage.setItem(INITIALIZED_STORAGE_KEY, '1');
      return seeded;
    }

    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBookings(bookings: Booking[]): void {
  try {
    localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    localStorage.setItem(INITIALIZED_STORAGE_KEY, '1');
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function generateReferenceCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `FR-${num}`;
}
