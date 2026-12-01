import { useMemo, useState } from 'react';
import { Calendar, Lock, ShieldCheck, Trash2, TrendingUp, Users, X } from 'lucide-react';
import { motion } from 'motion/react';
import { formatIQD } from '../data/barbershopData';
import { Booking } from '../types';
import { getTodayIso } from '../utils/storage';
import { JewelButton } from './JewelButton';

interface OwnerDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
  onCancelBooking: (id: string) => void;
}

const OWNER_PIN = '1234';

export function OwnerDashboardModal({
  isOpen,
  onClose,
  bookings,
  onCancelBooking,
}: OwnerDashboardModalProps) {
  const [pinInput, setPinInput] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pinError, setPinError] = useState(false);
  const [viewFilter, setViewFilter] = useState<'today' | 'all'>('today');

  const todayIso = getTodayIso();

  const todaysBookings = useMemo(
    () =>
      bookings
        .filter((b) => b.dateIso === todayIso)
        .sort((a, b) => a.timeSlot.localeCompare(b.timeSlot)),
    [bookings, todayIso]
  );

  const allUpcomingBookings = useMemo(
    () =>
      bookings
        .filter((b) => b.dateIso >= todayIso)
        .sort((a, b) => {
          if (a.dateIso !== b.dateIso) return a.dateIso.localeCompare(b.dateIso);
          return a.timeSlot.localeCompare(b.timeSlot);
        }),
    [bookings, todayIso]
  );

  const todayIncome = useMemo(
    () => todaysBookings.reduce((sum, b) => sum + b.priceIQD, 0),
    [todaysBookings]
  );

  const totalUpcomingIncome = useMemo(
    () => allUpcomingBookings.reduce((sum, b) => sum + b.priceIQD, 0),
    [allUpcomingBookings]
  );

  if (!isOpen) return null;

  const handleVerifyPin = (value: string) => {
    setPinInput(value);
    setPinError(false);
    if (value.length === 4) {
      if (value === OWNER_PIN) {
        setIsUnlocked(true);
      } else {
        setPinError(true);
        setTimeout(() => setPinInput(''), 380);
      }
    }
  };

  const handleDigitClick = (digit: string) => {
    if (pinInput.length < 4) {
      handleVerifyPin(pinInput + digit);
    }
  };

  const handleClose = () => {
    setPinInput('');
    setPinError(false);
    setIsUnlocked(false);
    onClose();
  };

  const displayedRows = viewFilter === 'today' ? todaysBookings : allUpcomingBookings;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="لوحة المالك"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-md p-0 sm:p-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0E0E10] border border-[#C9A24B]/30 rounded-t-3xl sm:rounded-3xl shadow-2xl"
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-20 bg-[#0E0E10]/95 backdrop-blur-md border-b border-[#C9A24B]/20 px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-[#C9A24B]/15 border border-[#C9A24B]/35 flex items-center justify-center">
              {isUnlocked ? (
                <ShieldCheck className="w-4 h-4 text-[#C9A24B]" />
              ) : (
                <Lock className="w-4 h-4 text-[#C9A24B]" />
              )}
            </span>
            <div>
              <h2 className="text-base font-extrabold text-[#F4EFE6]">
                لوحة المالك — الفارس
              </h2>
              <p className="text-[11px] text-[#F4EFE6]/55">
                {isUnlocked ? 'متابعة المواعيد والدخل المتوقع' : 'منطقة محمية برمز الدخول'}
              </p>
            </div>
          </div>

          <JewelButton
            variant="black"
            size="icon"
            compactRim
            onClick={handleClose}
            aria-label="إغلاق"
          >
            <X className="w-4 h-4" />
          </JewelButton>
        </div>

        {!isUnlocked ? (
          <div className="p-6 sm:p-8 max-w-xs mx-auto text-center">
            <p className="text-sm font-semibold text-[#F4EFE6]/85 mb-5">
              أدخل رمز PIN المكون من 4 أرقام
            </p>

            {/* PIN Dots */}
            <div
              className={`flex items-center justify-center gap-3 mb-4 ${
                pinError ? 'animate-pulse' : ''
              }`}
              dir="ltr"
            >
              {[0, 1, 2, 3].map((idx) => {
                const filled = idx < pinInput.length;
                return (
                  <div
                    key={idx}
                    className={`w-11 h-12 rounded-xl border flex items-center justify-center text-lg font-bold transition-all ${
                      pinError
                        ? 'border-red-500 bg-red-500/15 text-red-400'
                        : filled
                        ? 'border-[#C9A24B] bg-[#C9A24B]/15 text-[#C9A24B]'
                        : 'border-[#F4EFE6]/15 bg-[#18181B] text-transparent'
                    }`}
                  >
                    {filled ? '•' : ''}
                  </div>
                );
              })}
            </div>

            {pinError && (
              <p className="text-xs font-semibold text-red-400 mb-3">
                الرمز غير صحيح، حاول مرة أخرى
              </p>
            )}

            {/* Touch Numeric Keypad */}
            <div className="grid grid-cols-3 gap-3 mt-4" dir="ltr">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                <JewelButton
                  key={digit}
                  variant="black"
                  size="md"
                  compactRim
                  fullWidth
                  onClick={() => handleDigitClick(digit)}
                  faceClassName="min-h-[44px] text-lg tabular-nums"
                >
                  {digit}
                </JewelButton>
              ))}
              <JewelButton
                variant="black"
                size="xs"
                compactRim
                fullWidth
                onClick={() => {
                  setPinInput('');
                  setPinError(false);
                }}
                faceClassName="min-h-[44px]"
              >
                مسح
              </JewelButton>
              <JewelButton
                variant="black"
                size="md"
                compactRim
                fullWidth
                onClick={() => handleDigitClick('0')}
                faceClassName="min-h-[44px] text-lg tabular-nums"
              >
                0
              </JewelButton>
              <JewelButton
                variant="black"
                size="xs"
                compactRim
                fullWidth
                onClick={() => setPinInput((p) => p.slice(0, -1))}
                faceClassName="min-h-[44px]"
              >
                حذف
              </JewelButton>
            </div>
          </div>
        ) : (
          <div className="p-5 sm:p-6 space-y-6">
            {/* Summary KPI Strip */}
            <div className="grid grid-cols-2 gap-3.5">
              <div className="bg-[#18181B] border border-[#C9A24B]/25 rounded-2xl p-4">
                <div className="flex items-center justify-between text-xs text-[#F4EFE6]/65 mb-2">
                  <span>{viewFilter === 'today' ? 'حجوزات اليوم' : 'كل الحجوزات'}</span>
                  <Users className="w-4 h-4 text-[#C9A24B]" />
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-[#F4EFE6] tabular-nums">
                  {viewFilter === 'today' ? todaysBookings.length : allUpcomingBookings.length}
                </p>
                <p className="text-[11px] text-[#F4EFE6]/50 mt-1 tabular-nums">
                  إجمالي القادم: {allUpcomingBookings.length} موعد
                </p>
              </div>

              <div className="bg-[#18181B] border border-[#C9A24B]/25 rounded-2xl p-4">
                <div className="flex items-center justify-between text-xs text-[#F4EFE6]/65 mb-2">
                  <span>
                    {viewFilter === 'today' ? 'الدخل المتوقع اليوم' : 'إجمالي الدخل المتوقع'}
                  </span>
                  <TrendingUp className="w-4 h-4 text-[#C9A24B]" />
                </div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#C9A24B] tabular-nums">
                  {formatIQD(viewFilter === 'today' ? todayIncome : totalUpcomingIncome)}
                </p>
                <p className="text-[11px] text-[#F4EFE6]/50 mt-1 tabular-nums">
                  إجمالي الأسبوع: {formatIQD(totalUpcomingIncome)}
                </p>
              </div>
            </div>

            {/* Filter Switch */}
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <h3 className="text-base font-bold text-[#F4EFE6] flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#C9A24B]" />
                <span>
                  {viewFilter === 'today' ? 'جدول مواعيد اليوم' : 'جميع المواعيد القادمة'}
                </span>
              </h3>

              <div className="flex items-center gap-2.5">
                <JewelButton
                  variant={viewFilter === 'today' ? 'gold' : 'black'}
                  size="xs"
                  onClick={() => setViewFilter('today')}
                >
                  اليوم ({todaysBookings.length})
                </JewelButton>
                <JewelButton
                  variant={viewFilter === 'all' ? 'gold' : 'black'}
                  size="xs"
                  onClick={() => setViewFilter('all')}
                >
                  الكل ({allUpcomingBookings.length})
                </JewelButton>
              </div>
            </div>

            {/* Appointments Table */}
            {displayedRows.length === 0 ? (
              <div className="bg-[#18181B] border border-[#C9A24B]/15 rounded-2xl p-6 text-center text-sm text-[#F4EFE6]/60">
                لا توجد مواعيد مسجلة ضمن هذا العرض حالياً.
              </div>
            ) : (
              <div className="bg-[#18181B] border border-[#C9A24B]/20 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-[#C9A24B]/20 text-[#C9A24B] bg-[#141417]">
                        <th className="py-3 px-3 font-bold whitespace-nowrap">الوقت</th>
                        {viewFilter === 'all' && (
                          <th className="py-3 px-3 font-bold whitespace-nowrap">التاريخ</th>
                        )}
                        <th className="py-3 px-3 font-bold whitespace-nowrap">الزبون</th>
                        <th className="py-3 px-3 font-bold whitespace-nowrap">الخدمة</th>
                        <th className="py-3 px-3 font-bold whitespace-nowrap">الحلاق</th>
                        <th className="py-3 px-3 font-bold whitespace-nowrap">المبلغ</th>
                        <th className="py-3 px-3 font-bold whitespace-nowrap">إجراء</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F4EFE6]/10">
                      {displayedRows.map((row) => (
                        <tr key={row.id} className="hover:bg-[#F4EFE6]/[0.03]">
                          <td className="py-3 px-3 font-bold text-[#F4EFE6] tabular-nums whitespace-nowrap">
                            {row.timeLabel}
                          </td>
                          {viewFilter === 'all' && (
                            <td className="py-3 px-3 text-[#F4EFE6]/75 whitespace-nowrap">
                              {row.dateLabel}
                            </td>
                          )}
                          <td className="py-3 px-3">
                            <div className="font-semibold text-[#F4EFE6] whitespace-nowrap">
                              {row.customerName}
                            </div>
                            <div
                              className="text-[11px] text-[#F4EFE6]/55 tabular-nums"
                              dir="ltr"
                            >
                              {row.customerPhone}
                            </div>
                          </td>
                          <td className="py-3 px-3 text-[#F4EFE6]/85 whitespace-nowrap">
                            {row.serviceName}
                          </td>
                          <td className="py-3 px-3 text-[#F4EFE6]/75 whitespace-nowrap">
                            {row.barberName}
                          </td>
                          <td className="py-3 px-3 font-bold text-[#C9A24B] tabular-nums whitespace-nowrap">
                            {formatIQD(row.priceIQD)}
                          </td>
                          <td className="py-3 px-3">
                            <JewelButton
                              variant="black"
                              size="icon"
                              compactRim
                              onClick={() => onCancelBooking(row.id)}
                              aria-label={`حذف موعد ${row.customerName}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </JewelButton>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
