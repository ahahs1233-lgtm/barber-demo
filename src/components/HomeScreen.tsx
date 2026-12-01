import { ArrowLeft, Clock, MapPin, Scissors, Star } from 'lucide-react';
import { motion } from 'motion/react';
import {
  BARBERS,
  GALLERY_PAIRS,
  HERO_IMAGE,
  REVIEWS,
  SECTION_BACKGROUNDS,
  SERVICES,
  WORKING_HOURS,
  formatIQD,
} from '../data/barbershopData';
import { Barber, Service, TabId } from '../types';
import { BeforeAfterCard } from './BeforeAfterCard';
import { JewelButton } from './JewelButton';
import { LuxuryImage } from './LuxuryImage';

interface HomeScreenProps {
  onNavigate: (tab: TabId) => void;
  onBookService: (service: Service) => void;
  onBookBarber: (barber: Barber) => void;
}

export function HomeScreen({
  onNavigate,
  onBookService,
  onBookBarber,
}: HomeScreenProps) {
  const popularServices = SERVICES.filter((s) => s.popular);

  return (
    <div className="pb-12">
      {/* Cinematic Full-Screen Hero */}
      <section className="relative min-h-[82vh] md:min-h-[76vh] flex flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 z-0">
          <LuxuryImage
            src={HERO_IMAGE}
            alt="صالون الفارس للحلاقة الرجالية الفاخرة"
            loading="eager"
            fallbackLabel="صالون الفارس"
            className="w-full h-full object-cover object-center scale-[1.02]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0E0E10] via-[#0E0E10]/65 to-[#0E0E10]/45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0E0E10]/70 via-transparent to-[#0E0E10]/40"
          />
        </div>

        {/* Top Minimal Brand Header */}
        <header className="relative z-10 max-w-5xl w-full mx-auto px-5 pt-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full border border-[#C9A24B]/50 bg-[#0E0E10]/60 backdrop-blur-md flex items-center justify-center">
              <Scissors className="w-4 h-4 text-[#C9A24B]" />
            </span>
            <span className="text-xl font-extrabold tracking-tight text-[#F4EFE6]">
              الفارس
            </span>
          </div>
          <JewelButton
            variant="black"
            size="sm"
            onClick={() => onNavigate('services')}
          >
            قائمة الخدمات
          </JewelButton>
        </header>

        {/* Hero Centerpiece Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-5xl w-full mx-auto px-5 pb-12 pt-16"
        >
          <p className="text-xs md:text-sm font-medium text-[#C9A24B] tracking-wide mb-3">
            صالون الفارس · عناية رجالية فاخرة
          </p>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#F4EFE6] leading-[1.2] max-w-xl"
            style={{ textWrap: 'balance' }}
          >
            الأناقة تبدأ من الكرسي
          </h1>
          <p className="mt-4 text-base md:text-lg text-[#F4EFE6]/80 max-w-md leading-relaxed">
            تجربة حلاقة متكاملة تجمع بين دقة الحرفية الكلاسيكية وهدوء الضيافة الراقية في كل تفصيل.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <JewelButton
              variant="gold"
              size="lg"
              onClick={() => onNavigate('booking')}
            >
              <span>احجز موعدك</span>
              <ArrowLeft className="w-4 h-4" />
            </JewelButton>
            <JewelButton
              variant="black"
              size="md"
              onClick={() => onNavigate('barbers')}
            >
              تعرّف على الحلاقين
            </JewelButton>
          </div>
        </motion.div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-5xl mx-auto px-5 space-y-14 mt-6">
        {/* Popular Services Horizontal Slider */}
        <section aria-labelledby="popular-services-heading">
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <p className="text-xs font-semibold text-[#C9A24B] mb-1">الأكثر طلباً</p>
              <h2
                id="popular-services-heading"
                className="text-2xl font-extrabold text-[#F4EFE6]"
              >
                خدماتنا المختارة
              </h2>
            </div>
            <JewelButton
              variant="black"
              size="sm"
              onClick={() => onNavigate('services')}
            >
              <span>عرض الكل</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </JewelButton>
          </div>

          <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-5 -mx-5 px-5 md:mx-0 md:px-0">
            {popularServices.map((service) => (
              <article
                key={service.id}
                className="snap-start shrink-0 w-[264px] sm:w-[280px] bg-[#18181B] border border-[#C9A24B]/20 rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="h-44 w-full overflow-hidden">
                  <LuxuryImage
                    src={service.imageUrl}
                    alt={service.name}
                    fallbackLabel={service.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-lg font-bold text-[#F4EFE6]">
                        {service.name}
                      </h3>
                      <span className="text-sm font-bold text-[#C9A24B] tabular-nums whitespace-nowrap">
                        {formatIQD(service.priceIQD)}
                      </span>
                    </div>
                    <p className="text-xs text-[#F4EFE6]/60 mt-1 flex items-center gap-1.5">
                      <span>{service.durationLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>شامل الاستشارة</span>
                    </p>
                  </div>
                  <JewelButton
                    variant="gold"
                    size="sm"
                    fullWidth
                    onClick={() => onBookService(service)}
                  >
                    احجز هذه الخدمة
                  </JewelButton>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Barbers Preview */}
        <section aria-labelledby="barbers-preview-heading">
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <p className="text-xs font-semibold text-[#C9A24B] mb-1">نخبة الخبراء</p>
              <h2
                id="barbers-preview-heading"
                className="text-2xl font-extrabold text-[#F4EFE6]"
              >
                فريق الحلاقين
              </h2>
            </div>
            <JewelButton
              variant="black"
              size="sm"
              onClick={() => onNavigate('barbers')}
            >
              <span>التفاصيل</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </JewelButton>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {BARBERS.map((barber) => (
              <article
                key={barber.id}
                className="group bg-[#18181B] border border-[#C9A24B]/20 rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/4.2] w-full overflow-hidden">
                    <LuxuryImage
                      src={barber.imageUrl}
                      alt={barber.name}
                      fallbackLabel={barber.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3.5 pb-2">
                    <div className="flex items-center justify-between gap-1">
                      <h3 className="text-sm sm:text-base font-bold text-[#F4EFE6] truncate">
                        {barber.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#C9A24B] tabular-nums shrink-0">
                        <Star className="w-3.5 h-3.5 fill-[#C9A24B] text-[#C9A24B]" />
                        {barber.rating.toFixed(1)}
                      </span>
                    </div>
                    <p className="text-xs text-[#F4EFE6]/65 mt-1 line-clamp-1">
                      {barber.specialty}
                    </p>
                  </div>
                </div>
                <div className="px-3 pb-4 pt-1">
                  <JewelButton
                    variant="black"
                    size="xs"
                    fullWidth
                    onClick={() => onBookBarber(barber)}
                  >
                    احجز مع {barber.name.split(' ')[0]}
                  </JewelButton>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Before / After Gallery */}
        <section aria-labelledby="gallery-heading">
          <div className="mb-5">
            <p className="text-xs font-semibold text-[#C9A24B] mb-1">نتائج حقيقية</p>
            <h2 id="gallery-heading" className="text-2xl font-extrabold text-[#F4EFE6]">
              معرض التحول — قبل وبعد
            </h2>
            <p className="text-sm text-[#F4EFE6]/65 mt-1">
              اضغط على «قبل» أو «بعد» داخل كل صورة لمقارنة النتيجة.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {GALLERY_PAIRS.map((item) => (
              <BeforeAfterCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* Customer Reviews with Subtle Section Background */}
        <section
          aria-labelledby="reviews-heading"
          className="relative rounded-3xl overflow-hidden border border-[#C9A24B]/20 bg-[#18181B]"
        >
          <div className="absolute inset-0 z-0 opacity-20">
            <LuxuryImage
              src={SECTION_BACKGROUNDS.reviews}
              alt="أجواء صالون الفارس"
              fallbackLabel="آراء العملاء"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0E0E10]/90 via-[#18181B]/90 to-[#0E0E10]" />
          </div>

          <div className="relative z-10 p-5 sm:p-8">
            <div className="mb-6">
              <p className="text-xs font-semibold text-[#C9A24B] mb-1">ثقة ضيوفنا</p>
              <h2 id="reviews-heading" className="text-2xl font-extrabold text-[#F4EFE6]">
                آراء العملاء
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="bg-[#0E0E10]/75 backdrop-blur-md border border-[#C9A24B]/18 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div
                      className="flex items-center gap-1 mb-3"
                      aria-label={`تقييم ${review.rating} من 5`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-[#C9A24B] text-[#C9A24B]"
                        />
                      ))}
                    </div>
                    <p className="text-sm text-[#F4EFE6]/90 leading-relaxed">
                      «{review.comment}»
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#F4EFE6]/10 flex items-center justify-between text-xs">
                    <span className="font-bold text-[#F4EFE6]">
                      {review.customerName}
                    </span>
                    <span className="text-[#C9A24B]/85">
                      {review.serviceName} · {review.dateLabel}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Working Hours & Lounge */}
        <section
          aria-labelledby="hours-heading"
          className="relative rounded-3xl overflow-hidden border border-[#C9A24B]/20 bg-[#18181B]"
        >
          <div className="grid grid-cols-1 md:grid-cols-5">
            <div className="md:col-span-2 h-48 md:h-auto relative">
              <LuxuryImage
                src={SECTION_BACKGROUNDS.workingHours}
                alt="أدوات الحلاقة الفاخرة في صالون الفارس"
                fallbackLabel="ساعات العمل"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#18181B] via-[#18181B]/30 to-transparent"
              />
            </div>

            <div className="md:col-span-3 p-5 sm:p-8 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-[#C9A24B] text-xs font-semibold mb-1.5">
                <Clock className="w-4 h-4" />
                <span>أوقات الدوام</span>
              </div>
              <h2 id="hours-heading" className="text-2xl font-extrabold text-[#F4EFE6] mb-5">
                ساعات العمل والموقع
              </h2>

              <div className="divide-y divide-[#F4EFE6]/10">
                {WORKING_HOURS.map((slot) => (
                  <div
                    key={slot.days}
                    className="py-3 flex items-center justify-between gap-4 text-sm"
                  >
                    <span className="font-semibold text-[#F4EFE6]">{slot.days}</span>
                    <span className="text-[#C9A24B] font-medium tabular-nums">
                      {slot.hours}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-[#F4EFE6]/10 flex items-center gap-2 text-xs sm:text-sm text-[#F4EFE6]/70">
                <MapPin className="w-4 h-4 text-[#C9A24B] shrink-0" />
                <span>بغداد — المنصور، شارع 14 رمضان، مجمع الفارس</span>
              </div>
            </div>
          </div>
        </section>

        {/* Final Experience CTA Banner */}
        <section className="relative rounded-3xl overflow-hidden border border-[#C9A24B]/30">
          <div className="absolute inset-0 z-0">
            <LuxuryImage
              src={SECTION_BACKGROUNDS.ctaBanner}
              alt="احجز جلستك القادمة في صالون الفارس"
              fallbackLabel="الفارس"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0E0E10] via-[#0E0E10]/80 to-[#0E0E10]/60"
            />
          </div>
          <div className="relative z-10 px-6 py-10 sm:py-12 text-center max-w-xl mx-auto">
            <h2
              className="text-2xl sm:text-3xl font-extrabold text-[#F4EFE6]"
              style={{ textWrap: 'balance' }}
            >
              كرسيك جاهز في الوقت الذي يناسبك
            </h2>
            <p className="text-sm text-[#F4EFE6]/75 mt-2.5 leading-relaxed mb-6">
              اختر الخدمة والحلاق والموعد المناسب خلال أقل من دقيقة دون انتظار.
            </p>
            <JewelButton
              variant="gold"
              size="lg"
              onClick={() => onNavigate('booking')}
            >
              <span>احجز موعدك الآن</span>
              <ArrowLeft className="w-4 h-4" />
            </JewelButton>
          </div>
        </section>
      </div>
    </div>
  );
}
