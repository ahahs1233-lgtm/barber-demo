import { CalendarCheck, CalendarPlus, Home, Scissors, Users } from 'lucide-react';
import { TabId } from '../types';
import { JewelButton } from './JewelButton';

interface BottomNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  bookingsCount: number;
}

const NAV_ITEMS: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'الرئيسية', icon: Home },
  { id: 'services', label: 'الخدمات', icon: Scissors },
  { id: 'barbers', label: 'الحلاقين', icon: Users },
  { id: 'booking', label: 'احجز', icon: CalendarPlus },
  { id: 'my-bookings', label: 'حجوزاتي', icon: CalendarCheck },
];

export function BottomNav({ activeTab, onSelectTab, bookingsCount }: BottomNavProps) {
  return (
    <nav
      aria-label="التنقل الرئيسي"
      className="fixed bottom-0 inset-x-0 z-40 bg-[#0E0E10]/92 backdrop-blur-xl border-t border-[#C9A24B]/25 pb-safe"
    >
      <div className="max-w-4xl mx-auto grid grid-cols-5 items-center gap-1.5 sm:gap-2.5 px-2 sm:px-4 py-2">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <JewelButton
              key={item.id}
              variant={isActive ? 'gold' : 'black'}
              fullWidth
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              faceClassName="px-1 py-1.5 min-h-[42px]"
            >
              <span className="flex flex-col items-center justify-center gap-0.5 w-full">
                <span className="relative inline-flex items-center justify-center">
                  <Icon className="w-[17px] h-[17px]" strokeWidth={isActive ? 2.4 : 1.9} />
                  {item.id === 'my-bookings' && bookingsCount > 0 && (
                    <span
                      className={`absolute -top-1.5 -left-2.5 min-w-[15px] h-[15px] px-1 rounded-full text-[9px] font-extrabold flex items-center justify-center tabular-nums ${
                        isActive
                          ? 'bg-[#2b1b02] text-[#fbe9a6]'
                          : 'bg-[#e2b84f] text-[#2b1b02]'
                      }`}
                    >
                      {bookingsCount}
                    </span>
                  )}
                </span>
                <span className="text-[10px] sm:text-[11px] leading-none whitespace-nowrap">
                  {item.label}
                </span>
              </span>
            </JewelButton>
          );
        })}
      </div>
    </nav>
  );
}
