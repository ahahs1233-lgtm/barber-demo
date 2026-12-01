import { useEffect, useMemo, useState } from 'react';
import { Lock } from 'lucide-react';
import { BarbersScreen } from './components/BarbersScreen';
import { BookingScreen } from './components/BookingScreen';
import { BottomNav } from './components/BottomNav';
import { HomeScreen } from './components/HomeScreen';
import { JewelButton } from './components/JewelButton';
import { MyBookingsScreen } from './components/MyBookingsScreen';
import { OwnerDashboardModal } from './components/OwnerDashboardModal';
import { ServicesScreen } from './components/ServicesScreen';
import { Barber, Booking, Service, TabId } from './types';
import { getTodayIso, loadBookings, saveBookings } from './utils/storage';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [bookings, setBookings] = useState<Booking[]>(() => loadBookings());
  const [preselectedService, setPreselectedService] = useState<Service | null>(null);
  const [preselectedBarber, setPreselectedBarber] = useState<Barber | null>(null);
  const [isOwnerOpen, setIsOwnerOpen] = useState(false);

  useEffect(() => {
    saveBookings(bookings);
  }, [bookings]);

  const upcomingCount = useMemo(() => {
    const todayIso = getTodayIso();
    return bookings.filter((b) => b.dateIso >= todayIso).length;
  }, [bookings]);

  const navigateTo = (tab: TabId) => {
    if (tab !== 'booking') {
      setPreselectedService(null);
      setPreselectedBarber(null);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookService = (service: Service) => {
    setPreselectedService(service);
    setPreselectedBarber(null);
    setActiveTab('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookBarber = (barber: Barber) => {
    setPreselectedBarber(barber);
    setPreselectedService(null);
    setActiveTab('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmBooking = (newBooking: Booking) => {
    setBookings((prev) => [newBooking, ...prev]);
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#0E0E10] text-[#F4EFE6] flex flex-col">
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeScreen
            onNavigate={navigateTo}
            onBookService={handleBookService}
            onBookBarber={handleBookBarber}
          />
        )}

        {activeTab === 'services' && (
          <ServicesScreen onBookService={handleBookService} />
        )}

        {activeTab === 'barbers' && (
          <BarbersScreen onBookBarber={handleBookBarber} />
        )}

        {activeTab === 'booking' && (
          <BookingScreen
            initialService={preselectedService}
            initialBarber={preselectedBarber}
            existingBookings={bookings}
            onConfirmBooking={handleConfirmBooking}
            onClearPreselection={() => {
              setPreselectedService(null);
              setPreselectedBarber(null);
            }}
            onNavigate={navigateTo}
          />
        )}

        {activeTab === 'my-bookings' && (
          <MyBookingsScreen
            bookings={bookings}
            onCancelBooking={handleCancelBooking}
            onNavigate={navigateTo}
          />
        )}
      </main>

      {/* Subtle Unified Footer above Bottom Nav */}
      <footer className="max-w-5xl w-full mx-auto px-5 pb-28 pt-5 border-t border-[#F4EFE6]/10 flex items-center justify-between gap-3 text-xs text-[#F4EFE6]/55">
        <div className="space-y-0.5">
          <p className="font-semibold text-[#F4EFE6]/75">
            نموذج تجريبي من أحمد ديجتل
          </p>
          <p className="text-[11px]">
            تُحفظ الحجوزات محلياً على جهازك لغرض التجربة ولا تُرسل لأي جهة.
          </p>
        </div>

        <JewelButton
          variant="black"
          size="icon"
          compactRim
          onClick={() => setIsOwnerOpen(true)}
          aria-label="دخول لوحة المالك"
          title="لوحة المالك"
        >
          <Lock className="w-4 h-4" />
        </JewelButton>
      </footer>

      <BottomNav
        activeTab={activeTab}
        onSelectTab={navigateTo}
        bookingsCount={upcomingCount}
      />

      <OwnerDashboardModal
        isOpen={isOwnerOpen}
        onClose={() => setIsOwnerOpen(false)}
        bookings={bookings}
        onCancelBooking={handleCancelBooking}
      />
    </div>
  );
}
