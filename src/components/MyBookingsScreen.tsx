import { useState } from 'react';
import { Calendar, CalendarX, Clock, Scissors, Trash2, User } from 'lucide-react';
import { motion } from 'motion/react';
import { formatIQD } from '../data/barbershopData';
import { Booking, TabId } from '../types';
import { getTodayIso } from '../utils/storage';
import { JewelButton } from './JewelButton';

interface MyBookingsScreenProps {
  bookings: Booking[];
  onCancelBooking: (bookingId: string) => void;
  onNavigate: (tab: TabId) => void;
}

export function MyBookingsScreen({
  bookings,
  onCancelBooking,
  onNavigate,
}: MyBookingsScreenProps) {
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const todayIso = getTodayIso();

  const upcomingBookings = bookings
    .filter((b) => b.dateIso >= todayIso)
    .sort((a, b) => {
      if (a.dateIso !== b.dateIso) return a.dateIso.localeCompare(b.dateIso);
      return a.timeSlot.localeCompare(b.timeSlot);
    });

  return (
    <div className="max-w-3xl mx-auto px-5 pt-7 pb-14">
      <header className="mb-7">
        <p className="text-xs font-semibold text-[#C9A24B] mb-1">المواعيد المسجلة</p>
        <h1 className="text-3xl font-extrabold text-[#F4EFE6]">حجوزاتي</h1>
        <p className="text-sm text-[#F4EFE6]/70 mt-1.5">
          تُحفظ هذه المواعيد محلياً على جهازك ويمكنك إلغاء أي موعد في أي وقت.
        </p>
      </header>

      {upcomingBookings.length === 0 ? (
        <div className="bg-[#18181B] border border-[#C9A24B]/20 rounded-3xl p-8 text-center">
          <div className="w-14 h-14 rounded-full bg-[#C9A24B]/12 border border-[#C9A24B]/30 flex items-center justify-center mx-auto mb-4">
            <CalendarX className="w-6 h-6 text-[#C9A24B]" />
          </div>
          <h2 className="text-xl font-bold text-[#F4EFE6]">لا توجد حجوزات قادمة</h2>
          <p className="text-sm text-[#F4EFE6]/65 mt-1.5 max-w-sm mx-auto mb-6">
            اختر خدمتك المفضلة وحدد الموعد المناسب لك في صالون الفارس.
          </p>
          <JewelButton
            variant="gold"
            size="lg"
            onClick={() => onNavigate('booking')}
          >
            احجز موعدك الآن
          </JewelButton>
        </div>
      ) : (
        <div className="space-y-4">
          {upcomingBookings.map((booking, index) => {
            const isConfirming = confirmingId === booking.id;
            const isToday = booking.dateIso === todayIso;

            return (
              <motion.article
                key={booking.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="bg-[#18181B] border border-[#C9A24B]/20 rounded-2xl p-4 sm:p-5 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#C9A24B] tabular-nums">
                      {booking.referenceCode}
                      {isToday ? ' · اليوم' : ''}
                    </p>
                    <h2 className="text-lg font-extrabold text-[#F4EFE6] mt-0.5 flex items-center gap-2">
                      <Scissors className="w-4 h-4 text-[#C9A24B]" />
                      <span>{booking.serviceName}</span>
                    </h2>
                  </div>
                  <span className="text-base font-extrabold text-[#C9A24B] tabular-nums whitespace-nowrap">
                    {formatIQD(booking.priceIQD)}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs sm:text-sm text-[#F4EFE6]/80 pt-2 border-t border-[#F4EFE6]/10">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-[#C9A24B] shrink-0" />
                    <span>{booking.barberName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#C9A24B] shrink-0" />
                    <span>{booking.dateLabel}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#C9A24B] shrink-0" />
                    <span className="tabular-nums font-semibold text-[#F4EFE6]">
                      {booking.timeLabel}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#F4EFE6]/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#F4EFE6]/55">
                    باسم: {booking.customerName}
                  </span>

                  {!isConfirming ? (
                    <JewelButton
                      variant="black"
                      size="sm"
                      onClick={() => setConfirmingId(booking.id)}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>إلغاء الحجز</span>
                    </JewelButton>
                  ) : (
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="text-xs text-red-300 font-medium">
                        تأكيد الإلغاء؟
                      </span>
                      <JewelButton
                        variant="gold"
                        size="xs"
                        onClick={() => {
                          onCancelBooking(booking.id);
                          setConfirmingId(null);
                        }}
                      >
                        نعم، إلغاء
                      </JewelButton>
                      <JewelButton
                        variant="black"
                        size="xs"
                        onClick={() => setConfirmingId(null)}
                      >
                        تراجع
                      </JewelButton>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </div>
  );
}
