import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Phone,
  Scissors,
  Star,
  User,
} from 'lucide-react';
import { motion } from 'motion/react';
import { BARBERS, SERVICES, TIME_SLOTS, formatIQD } from '../data/barbershopData';
import { Barber, Booking, Service, TabId } from '../types';
import { generateReferenceCode, getNextSevenDays } from '../utils/storage';
import { JewelButton } from './JewelButton';
import { LuxuryImage } from './LuxuryImage';

interface BookingScreenProps {
  initialService: Service | null;
  initialBarber: Barber | null;
  existingBookings: Booking[];
  onConfirmBooking: (booking: Booking) => void;
  onClearPreselection: () => void;
  onNavigate: (tab: TabId) => void;
}

const STEPS = [
  { num: 1, label: 'الخدمة' },
  { num: 2, label: 'الحلاق' },
  { num: 3, label: 'الموعد' },
  { num: 4, label: 'التأكيد' },
];

export function BookingScreen({
  initialService,
  initialBarber,
  existingBookings,
  onConfirmBooking,
  onClearPreselection,
  onNavigate,
}: BookingScreenProps) {
  const days = useMemo(() => getNextSevenDays(), []);

  const [selectedService, setSelectedService] = useState<Service | null>(initialService);
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(initialBarber);
  const [selectedDateIso, setSelectedDateIso] = useState<string>(days[0].iso);
  const [selectedSlot, setSelectedSlot] = useState<{ value: string; label: string } | null>(
    null
  );
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  const [step, setStep] = useState<number>(() => {
    if (initialService && initialBarber) return 3;
    if (initialService) return 2;
    return 1;
  });

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
      setStep(initialBarber ? 3 : 2);
      setConfirmedBooking(null);
    } else if (initialBarber) {
      setSelectedBarber(initialBarber);
      setStep(1);
      setConfirmedBooking(null);
    }
  }, [initialService, initialBarber]);

  const bookedSlotsSet = useMemo(() => {
    if (!selectedBarber) return new Set<string>();
    const taken = existingBookings
      .filter(
        (b) => b.barberId === selectedBarber.id && b.dateIso === selectedDateIso
      )
      .map((b) => b.timeSlot);
    return new Set(taken);
  }, [existingBookings, selectedBarber, selectedDateIso]);

  const selectedDayObj = useMemo(
    () => days.find((d) => d.iso === selectedDateIso) ?? days[0],
    [days, selectedDateIso]
  );

  const handleSelectService = (service: Service) => {
    setSelectedService(service);
    setSelectedSlot(null);
    if (selectedBarber) {
      setStep(3);
    } else {
      setStep(2);
    }
  };

  const handleSelectBarber = (barber: Barber) => {
    setSelectedBarber(barber);
    setSelectedSlot(null);
    setStep(3);
  };

  const handleSelectDate = (iso: string) => {
    setSelectedDateIso(iso);
    setSelectedSlot(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = customerName.trim();
    const cleanedPhone = customerPhone.replace(/\s+/g, '');

    if (trimmedName.length < 2) {
      setFormError('يرجى إدخال الاسم الكامل بشكل صحيح.');
      return;
    }
    if (!/^[0-9+]{8,15}$/.test(cleanedPhone)) {
      setFormError('يرجى إدخال رقم هاتف صحيح (8 إلى 15 رقماً).');
      return;
    }
    if (!selectedService || !selectedBarber || !selectedSlot) {
      setFormError('يرجى التأكد من إكمال جميع خطوات الحجز.');
      return;
    }

    setFormError(null);

    const newBooking: Booking = {
      id: `bk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      referenceCode: generateReferenceCode(),
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      priceIQD: selectedService.priceIQD,
      durationLabel: selectedService.durationLabel,
      barberId: selectedBarber.id,
      barberName: selectedBarber.name,
      dateIso: selectedDayObj.iso,
      dateLabel: selectedDayObj.fullLabel,
      timeSlot: selectedSlot.value,
      timeLabel: selectedSlot.label,
      customerName: trimmedName,
      customerPhone: customerPhone.trim(),
      createdAt: new Date().toISOString(),
    };

    onConfirmBooking(newBooking);
    onClearPreselection();
    setConfirmedBooking(newBooking);
  };

  const handleStartNew = () => {
    setConfirmedBooking(null);
    setSelectedService(null);
    setSelectedBarber(null);
    setSelectedDateIso(days[0].iso);
    setSelectedSlot(null);
    setCustomerName('');
    setCustomerPhone('');
    setFormError(null);
    onClearPreselection();
    setStep(1);
  };

  if (confirmedBooking) {
    return (
      <div className="max-w-xl mx-auto px-5 pt-8 pb-14">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#18181B] border border-[#C9A24B]/40 rounded-3xl p-6 sm:p-8 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-[#C9A24B]/15 border border-[#C9A24B]/50 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-[#C9A24B]" />
          </div>

          <p className="text-xs font-semibold text-[#C9A24B] mb-1">
            رقم المرجع · {confirmedBooking.referenceCode}
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F4EFE6]">
            تم تأكيد موعدك بنجاح
          </h1>
          <p className="text-sm text-[#F4EFE6]/70 mt-2">
            نتشرف باستقبالك في صالون الفارس. تم حفظ تفاصيل الحجز محلياً على جهازك.
          </p>

          <div className="mt-6 bg-[#0E0E10] border border-[#C9A24B]/20 rounded-2xl p-4 sm:p-5 text-right space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#F4EFE6]/60">الخدمة</span>
              <span className="font-bold text-[#F4EFE6]">
                {confirmedBooking.serviceName} ({confirmedBooking.durationLabel})
              </span>
            </div>
            <div className="h-px bg-[#F4EFE6]/10" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#F4EFE6]/60">الحلاق</span>
              <span className="font-bold text-[#F4EFE6]">{confirmedBooking.barberName}</span>
            </div>
            <div className="h-px bg-[#F4EFE6]/10" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#F4EFE6]/60">التاريخ</span>
              <span className="font-bold text-[#F4EFE6]">{confirmedBooking.dateLabel}</span>
            </div>
            <div className="h-px bg-[#F4EFE6]/10" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#F4EFE6]/60">الوقت</span>
              <span className="font-bold text-[#C9A24B] tabular-nums">
                {confirmedBooking.timeLabel}
              </span>
            </div>
            <div className="h-px bg-[#F4EFE6]/10" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#F4EFE6]/60">الاسم</span>
              <span className="font-semibold text-[#F4EFE6]">{confirmedBooking.customerName}</span>
            </div>
            <div className="h-px bg-[#F4EFE6]/10" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#F4EFE6]/60">الهاتف</span>
              <span className="font-semibold text-[#F4EFE6] tabular-nums" dir="ltr">
                {confirmedBooking.customerPhone}
              </span>
            </div>
            <div className="h-px bg-[#F4EFE6]/10" />
            <div className="flex items-center justify-between text-base pt-1">
              <span className="font-bold text-[#F4EFE6]/80">التكلفة</span>
              <span className="font-extrabold text-[#C9A24B] tabular-nums">
                {formatIQD(confirmedBooking.priceIQD)}
              </span>
            </div>
          </div>

          <p className="mt-4 text-xs text-[#F4EFE6]/50">
            ملاحظة: هذا نموذج تجريبي ولا يتم إرسال الحجز إلى خادم خارجي.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <JewelButton
              variant="gold"
              size="md"
              fullWidth
              onClick={() => onNavigate('my-bookings')}
            >
              عرض حجوزاتي
            </JewelButton>
            <JewelButton
              variant="black"
              size="md"
              fullWidth
              onClick={handleStartNew}
            >
              حجز موعد آخر
            </JewelButton>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-5 pt-7 pb-14">
      <header className="mb-6">
        <p className="text-xs font-semibold text-[#C9A24B] mb-1">حجز فوري</p>
        <h1 className="text-3xl font-extrabold text-[#F4EFE6]">احجز موعدك</h1>
      </header>

      {/* 4-Step Progress Jewel Pills */}
      <div
        aria-label="خطوات الحجز"
        className="mb-8 grid grid-cols-4 gap-2 sm:gap-3"
      >
        {STEPS.map((s) => {
          const isCompleted = step > s.num;
          const isCurrent = step === s.num;
          const canClick =
            s.num < step ||
            (s.num === 2 && selectedService !== null) ||
            (s.num === 3 && selectedService !== null && selectedBarber !== null) ||
            (s.num === 4 &&
              selectedService !== null &&
              selectedBarber !== null &&
              selectedSlot !== null);

          return (
            <JewelButton
              key={s.num}
              variant={isCurrent || isCompleted ? 'gold' : 'black'}
              compactRim
              fullWidth
              disabled={!canClick && !isCurrent}
              onClick={() => canClick && setStep(s.num)}
              faceClassName="px-1.5 py-1.5 min-h-[36px]"
            >
              <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs">
                <span className="tabular-nums font-extrabold">
                  {isCompleted ? <Check className="w-3.5 h-3.5" /> : `${s.num}.`}
                </span>
                <span>{s.label}</span>
              </span>
            </JewelButton>
          );
        })}
      </div>

      {/* Step 1: Choose Service */}
      {step === 1 && (
        <motion.section
          key="step-1"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          aria-labelledby="step1-title"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 id="step1-title" className="text-xl font-bold text-[#F4EFE6]">
              1. اختر الخدمة المطلوبة
            </h2>
            {selectedBarber && (
              <span className="text-xs text-[#C9A24B]">
                الحلاق: {selectedBarber.name}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SERVICES.map((service) => {
              const isSelected = selectedService?.id === service.id;
              return (
                <article
                  key={service.id}
                  onClick={() => handleSelectService(service)}
                  className={`cursor-pointer bg-[#18181B] rounded-2xl overflow-hidden border transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#C9A24B] ring-1 ring-[#C9A24B]/50'
                      : 'border-[#C9A24B]/20 hover:border-[#C9A24B]/50'
                  }`}
                >
                  <div className="flex items-stretch">
                    <div className="w-28 h-28 shrink-0 overflow-hidden">
                      <LuxuryImage
                        src={service.imageUrl}
                        alt={service.name}
                        fallbackLabel={service.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-3.5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-base font-bold text-[#F4EFE6]">
                          {service.name}
                        </h3>
                        <p className="text-xs text-[#F4EFE6]/60 mt-1">
                          {service.durationLabel}
                        </p>
                      </div>
                      <p className="text-sm font-extrabold text-[#C9A24B] tabular-nums mt-2">
                        {formatIQD(service.priceIQD)}
                      </p>
                    </div>
                  </div>
                  <div className="px-3.5 pb-4 pt-2 border-t border-[#F4EFE6]/10">
                    <JewelButton
                      variant={isSelected ? 'gold' : 'black'}
                      size="xs"
                      fullWidth
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectService(service);
                      }}
                    >
                      {isSelected ? 'تم اختيار الخدمة' : 'اختيار الخدمة'}
                    </JewelButton>
                  </div>
                </article>
              );
            })}
          </div>
        </motion.section>
      )}

      {/* Step 2: Choose Barber */}
      {step === 2 && (
        <motion.section
          key="step-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          aria-labelledby="step2-title"
        >
          <div className="flex items-center justify-between mb-5 gap-3">
            <h2 id="step2-title" className="text-xl font-bold text-[#F4EFE6]">
              2. اختر الحلاق المفضل
            </h2>
            <JewelButton
              variant="black"
              size="xs"
              onClick={() => setStep(1)}
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>تغيير الخدمة</span>
            </JewelButton>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BARBERS.map((barber) => {
              const isSelected = selectedBarber?.id === barber.id;
              return (
                <article
                  key={barber.id}
                  onClick={() => handleSelectBarber(barber)}
                  className={`cursor-pointer bg-[#18181B] rounded-2xl p-4 border transition-all flex flex-col justify-between gap-4 ${
                    isSelected
                      ? 'border-[#C9A24B] ring-1 ring-[#C9A24B]/50'
                      : 'border-[#C9A24B]/20 hover:border-[#C9A24B]/50'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-[#C9A24B]/25">
                      <LuxuryImage
                        src={barber.imageUrl}
                        alt={barber.name}
                        fallbackLabel={barber.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-base font-bold text-[#F4EFE6] truncate">
                          {barber.name}
                        </h3>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#C9A24B] tabular-nums shrink-0">
                          <Star className="w-3.5 h-3.5 fill-[#C9A24B] text-[#C9A24B]" />
                          {barber.rating.toFixed(1)}
                        </span>
                      </div>
                      <p className="text-xs text-[#F4EFE6]/65 mt-1 line-clamp-2">
                        {barber.specialty}
                      </p>
                      <p className="text-[11px] text-[#C9A24B]/85 mt-1.5">
                        خبرة {barber.experienceYears} سنوات
                      </p>
                    </div>
                  </div>
                  <JewelButton
                    variant={isSelected ? 'gold' : 'black'}
                    size="xs"
                    fullWidth
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectBarber(barber);
                    }}
                  >
                    {isSelected ? 'تم اختيار الحلاق' : `اختيار ${barber.name.split(' ')[0]}`}
                  </JewelButton>
                </article>
              );
            })}
          </div>
        </motion.section>
      )}

      {/* Step 3: Pick Date (Next 7 Days) & Time Slot */}
      {step === 3 && (
        <motion.section
          key="step-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          aria-labelledby="step3-title"
          className="space-y-6"
        >
          <div className="flex items-center justify-between gap-3">
            <h2 id="step3-title" className="text-xl font-bold text-[#F4EFE6]">
              3. اختر اليوم والوقت
            </h2>
            <JewelButton
              variant="black"
              size="xs"
              onClick={() => setStep(2)}
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>تغيير الحلاق</span>
            </JewelButton>
          </div>

          {/* Selected Summary Strip */}
          {selectedService && selectedBarber && (
            <div className="bg-[#18181B] border border-[#C9A24B]/20 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 text-[#F4EFE6]/85">
                <Scissors className="w-3.5 h-3.5 text-[#C9A24B]" />
                <span className="font-bold">{selectedService.name}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedBarber.name}</span>
              </div>
              <span className="font-bold text-[#C9A24B] tabular-nums">
                {formatIQD(selectedService.priceIQD)}
              </span>
            </div>
          )}

          {/* 7-Day Date Picker */}
          <div>
            <p className="text-sm font-semibold text-[#F4EFE6]/85 mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#C9A24B]" />
              <span>اختر التاريخ (الأيام السبعة القادمة)</span>
            </p>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2.5">
              {days.map((day) => {
                const isSelected = day.iso === selectedDateIso;
                return (
                  <JewelButton
                    key={day.iso}
                    variant={isSelected ? 'gold' : 'black'}
                    compactRim
                    fullWidth
                    onClick={() => handleSelectDate(day.iso)}
                    faceClassName="px-1.5 py-2.5 min-h-[68px]"
                  >
                    <span className="flex flex-col items-center justify-center gap-0.5 leading-tight">
                      <span className="text-[10px] opacity-80">{day.dayName}</span>
                      <span className="text-base font-extrabold tabular-nums">
                        {day.dayNumber}
                      </span>
                      <span className="text-[9px] opacity-80">{day.monthName}</span>
                    </span>
                  </JewelButton>
                );
              })}
            </div>
          </div>

          {/* Time Slots */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold text-[#F4EFE6]/85 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C9A24B]" />
                <span>اختر الساعة المناسبة</span>
              </p>
              <span className="text-xs text-[#F4EFE6]/50">
                المواعيد المحجوزة معطّلة
              </span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {TIME_SLOTS.map((slot) => {
                const isBooked = bookedSlotsSet.has(slot.value);
                const isSelected = selectedSlot?.value === slot.value;

                return (
                  <JewelButton
                    key={slot.value}
                    variant={isSelected ? 'gold' : 'black'}
                    compactRim
                    fullWidth
                    disabled={isBooked}
                    onClick={() => setSelectedSlot(slot)}
                    faceClassName="px-2 py-2 min-h-[44px]"
                  >
                    <span className="flex flex-col items-center justify-center leading-tight">
                      <span
                        className={`text-xs sm:text-sm font-bold tabular-nums ${
                          isBooked ? 'line-through' : ''
                        }`}
                      >
                        {slot.label}
                      </span>
                      {isBooked && (
                        <span className="text-[9px] opacity-80 mt-0.5">محجوز</span>
                      )}
                    </span>
                  </JewelButton>
                );
              })}
            </div>
          </div>

          <div className="pt-3">
            <JewelButton
              variant={selectedSlot ? 'gold' : 'black'}
              size="lg"
              fullWidth
              disabled={!selectedSlot}
              onClick={() => setStep(4)}
            >
              {selectedSlot
                ? `متابعة · ${selectedSlot.label}`
                : 'اختر وقتاً للمتابعة'}
            </JewelButton>
          </div>
        </motion.section>
      )}

      {/* Step 4: Customer Info & Confirm */}
      {step === 4 && (
        <motion.section
          key="step-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          aria-labelledby="step4-title"
          className="space-y-6"
        >
          <div className="flex items-center justify-between gap-3">
            <h2 id="step4-title" className="text-xl font-bold text-[#F4EFE6]">
              4. بياناتك وتأكيد الحجز
            </h2>
            <JewelButton
              variant="black"
              size="xs"
              onClick={() => setStep(3)}
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>تغيير الموعد</span>
            </JewelButton>
          </div>

          {/* Summary Card */}
          {selectedService && selectedBarber && selectedSlot && (
            <div className="bg-[#18181B] border border-[#C9A24B]/30 rounded-2xl p-4 sm:p-5 space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#F4EFE6]/60">الخدمة</span>
                <span className="font-bold text-[#F4EFE6]">
                  {selectedService.name} ({selectedService.durationLabel})
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#F4EFE6]/60">الحلاق</span>
                <span className="font-bold text-[#F4EFE6]">{selectedBarber.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#F4EFE6]/60">الموعد</span>
                <span className="font-bold text-[#F4EFE6]">
                  {selectedDayObj.fullLabel} ·{' '}
                  <span className="text-[#C9A24B] tabular-nums">
                    {selectedSlot.label}
                  </span>
                </span>
              </div>
              <div className="pt-2 border-t border-[#F4EFE6]/10 flex items-center justify-between text-base">
                <span className="font-bold text-[#F4EFE6]/85">الإجمالي</span>
                <span className="font-extrabold text-[#C9A24B] tabular-nums">
                  {formatIQD(selectedService.priceIQD)}
                </span>
              </div>
            </div>
          )}

          {/* Customer Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="customer-name"
                className="block text-sm font-semibold text-[#F4EFE6] mb-2"
              >
                الاسم الكامل
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#C9A24B] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="customer-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="مثال: أحمد كريم"
                  className="w-full min-h-[50px] pr-11 pl-4 rounded-xl bg-[#18181B] border border-[#C9A24B]/25 focus:border-[#C9A24B] text-[#F4EFE6] placeholder:text-[#F4EFE6]/35 text-sm outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="customer-phone"
                className="block text-sm font-semibold text-[#F4EFE6] mb-2"
              >
                رقم الهاتف
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#C9A24B] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="customer-phone"
                  type="tel"
                  inputMode="tel"
                  dir="ltr"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="0770 123 4567"
                  className="w-full min-h-[50px] pr-11 pl-4 text-right rounded-xl bg-[#18181B] border border-[#C9A24B]/25 focus:border-[#C9A24B] text-[#F4EFE6] placeholder:text-[#F4EFE6]/35 text-sm outline-none transition-colors tabular-nums"
                />
              </div>
            </div>

            {formError && (
              <p
                role="alert"
                className="text-xs font-semibold text-red-400 bg-red-950/40 border border-red-500/30 rounded-xl px-4 py-2.5"
              >
                {formError}
              </p>
            )}

            <JewelButton
              type="submit"
              variant="gold"
              size="lg"
              fullWidth
            >
              تأكيد الحجز
            </JewelButton>
          </form>
        </motion.section>
      )}
    </div>
  );
}
