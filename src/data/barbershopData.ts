import { Barber, GalleryPair, Review, Service } from '../types';

const pexelsUrl = (id: string) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`;

export const HERO_IMAGE = pexelsUrl('2076931');

export const SECTION_BACKGROUNDS = {
  reviews: pexelsUrl('4625624'),
  workingHours: pexelsUrl('2775272'),
  ctaBanner: pexelsUrl('7697672'),
};

export const SERVICES: Service[] = [
  {
    id: 'haircut',
    name: 'قص شعر',
    description: 'قصة عصرية أو كلاسيكية مرسومة بدقة حسب ملامح الوجه مع غسيل وتصفيف.',
    durationMinutes: 30,
    durationLabel: '30 دقيقة',
    priceIQD: 8000,
    imageUrl: pexelsUrl('7697441'),
    popular: true,
  },
  {
    id: 'razor-shave',
    name: 'حلاقة ذقن بالموس',
    description: 'تحديد وتهذيب اللحية بالموس التقليدي مع منشفة ساخنة وزيوت مهدئة.',
    durationMinutes: 20,
    durationLabel: '20 دقيقة',
    priceIQD: 5000,
    imageUrl: pexelsUrl('6007400'),
    popular: true,
  },
  {
    id: 'haircut-beard',
    name: 'قص + ذقن',
    description: 'الباقة المتكاملة لتنسيق الشعر واللحية مع مساج سريع للرأس ومنشفة دافئة.',
    durationMinutes: 45,
    durationLabel: '45 دقيقة',
    priceIQD: 12000,
    imageUrl: pexelsUrl('9709013'),
    popular: true,
  },
  {
    id: 'facial-care',
    name: 'عناية بالوجه',
    description: 'تنظيف عميق بالبخار وماسك الفحم والذهب لإزالة الشوائب وإشراقة البشرة.',
    durationMinutes: 35,
    durationLabel: '35 دقيقة',
    priceIQD: 15000,
    imageUrl: pexelsUrl('5568407'),
    popular: true,
  },
  {
    id: 'hair-dye',
    name: 'صبغة',
    description: 'صبغة شعر أو لحية طبيعية خالية من الأمونيا بلون متجانس وثابت.',
    durationMinutes: 30,
    durationLabel: '30 دقيقة',
    priceIQD: 10000,
    imageUrl: pexelsUrl('7518742'),
    popular: false,
  },
  {
    id: 'groom-package',
    name: 'باقة العريس',
    description: 'جلسة VIP متكاملة تشمل قص، تحديد لحية، تنظيف بشرة ملكي، وتصفيف خاص للزفاف.',
    durationMinutes: 90,
    durationLabel: '90 دقيقة',
    priceIQD: 50000,
    imageUrl: pexelsUrl('3992850'),
    popular: true,
  },
];

export const BARBERS: Barber[] = [
  {
    id: 'barber-zaid',
    name: 'زيد العراقي',
    specialty: 'تدريج عصري وقصات كلاسيكية',
    experienceYears: 9,
    rating: 4.9,
    reviewsCount: 184,
    bio: 'خبير في دمج التدريجات الدقيقة مع الحفاظ على الطابع الرجولي الكلاسيكي.',
    imageUrl: pexelsUrl('1895701'),
  },
  {
    id: 'barber-mustafa',
    name: 'مصطفى الربيعي',
    specialty: 'رسم اللحية بالموس والمنشفة الساخنة',
    experienceYears: 7,
    rating: 4.9,
    reviewsCount: 142,
    bio: 'متخصص في نحت وتحديد اللحية وتقديم طقوس الحلاقة التقليدية الفاخرة.',
    imageUrl: pexelsUrl('2174113'),
  },
  {
    id: 'barber-karar',
    name: 'كرار المنصور',
    specialty: 'تجهيز العرسان والعناية بالبشرة',
    experienceYears: 8,
    rating: 4.8,
    reviewsCount: 119,
    bio: 'يشرف على باقات العرسان وجلسات العناية بالوجه بأحدث المستحضرات العالمية.',
    imageUrl: pexelsUrl('7697709'),
  },
  {
    id: 'barber-omar',
    name: 'عمر الجبوري',
    specialty: 'تصفيف الشعر الطويل والصبغات',
    experienceYears: 6,
    rating: 4.8,
    reviewsCount: 96,
    bio: 'رؤية فنية دقيقة لاختيار القصة والصبغة الأنسب لطبيعة الشعر وشكل الوجه.',
    imageUrl: pexelsUrl('7697711'),
  },
];

export const GALLERY_PAIRS: GalleryPair[] = [
  {
    id: 'gal-1',
    title: 'تدرج فيد متقن مع لحية محددة',
    barberName: 'زيد العراقي',
    beforeUrl: pexelsUrl('8619014'),
    afterUrl: pexelsUrl('8867485'),
  },
  {
    id: 'gal-2',
    title: 'إطلالة كلاسيكية وتشذيب حاد',
    barberName: 'مصطفى الربيعي',
    beforeUrl: pexelsUrl('10024232'),
    afterUrl: pexelsUrl('7447129'),
  },
  {
    id: 'gal-3',
    title: 'ترتيب كامل للذقن بالموس',
    barberName: 'كرار المنصور',
    beforeUrl: pexelsUrl('7447135'),
    afterUrl: pexelsUrl('7447136'),
  },
  {
    id: 'gal-4',
    title: 'تصفيف وتنعيم بمظهر طبيعي',
    barberName: 'عمر الجبوري',
    beforeUrl: pexelsUrl('7447145'),
    afterUrl: pexelsUrl('3998397'),
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    customerName: 'حيدر الكاظمي',
    serviceName: 'قص + ذقن',
    rating: 5,
    comment: 'مكان راقٍ جداً والاهتمام بالتفاصيل يبدأ من الاستقبال حتى آخر لمسة. الحلاقة عند زيد دائماً مضبوطة.',
    dateLabel: 'قبل 3 أيام',
  },
  {
    id: 'rev-2',
    customerName: 'سيف العبيدي',
    serviceName: 'باقة العريس',
    rating: 5,
    comment: 'حجزت باقة العريس ليوم زفافي، خدمة ملكية بكل معنى الكلمة والهدوء والنظافة على أعلى مستوى.',
    dateLabel: 'قبل أسبوع',
  },
  {
    id: 'rev-3',
    customerName: 'أمير السامرائي',
    serviceName: 'حلاقة ذقن بالموس',
    rating: 5,
    comment: 'تجربة المنشفة الساخنة وتحديد اللحية بالموس كانت مريحة جداً، والالتزام بالموعد ممتاز.',
    dateLabel: 'قبل أسبوعين',
  },
];

export const WORKING_HOURS = [
  { days: 'السبت — الأربعاء', hours: '10:00 ص — 11:00 م' },
  { days: 'الخميس', hours: '10:00 ص — 12:00 منتصف الليل' },
  { days: 'الجمعة', hours: '02:00 ظهراً — 11:30 م' },
];

export const TIME_SLOTS: { value: string; label: string }[] = [
  { value: '10:00', label: '10:00 ص' },
  { value: '11:00', label: '11:00 ص' },
  { value: '12:00', label: '12:00 م' },
  { value: '13:30', label: '01:30 م' },
  { value: '14:30', label: '02:30 م' },
  { value: '15:30', label: '03:30 م' },
  { value: '16:30', label: '04:30 م' },
  { value: '17:30', label: '05:30 م' },
  { value: '18:30', label: '06:30 م' },
  { value: '19:30', label: '07:30 م' },
  { value: '20:30', label: '08:30 م' },
  { value: '21:30', label: '09:30 م' },
];

export function formatIQD(amount: number): string {
  return `${amount.toLocaleString('en-US')} د.ع`;
}
