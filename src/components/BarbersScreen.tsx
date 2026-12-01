import { ArrowLeft, Award, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { BARBERS } from '../data/barbershopData';
import { Barber } from '../types';
import { JewelButton } from './JewelButton';
import { LuxuryImage } from './LuxuryImage';

interface BarbersScreenProps {
  onBookBarber: (barber: Barber) => void;
}

export function BarbersScreen({ onBookBarber }: BarbersScreenProps) {
  return (
    <div className="max-w-5xl mx-auto px-5 pt-7 pb-12">
      <header className="mb-7">
        <p className="text-xs font-semibold text-[#C9A24B] mb-1">صنّاع الأناقة</p>
        <h1 className="text-3xl font-extrabold text-[#F4EFE6]">فريق الحلاقين</h1>
        <p className="text-sm text-[#F4EFE6]/70 mt-1.5 max-w-xl">
          اختر الحلاق المتخصص حسب الأسلوب الذي تفضله واحجز موعدك معه مباشرة.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {BARBERS.map((barber, index) => (
          <motion.article
            key={barber.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
            className="bg-[#18181B] border border-[#C9A24B]/20 rounded-2xl overflow-hidden flex flex-col"
          >
            <div className="aspect-[16/11] w-full overflow-hidden relative">
              <LuxuryImage
                src={barber.imageUrl}
                alt={barber.name}
                fallbackLabel={barber.name}
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#18181B] via-transparent to-transparent"
              />
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-4 -mt-4 relative z-10">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xl font-extrabold text-[#F4EFE6]">
                    {barber.name}
                  </h2>
                  <div className="flex items-center gap-1 text-sm font-bold text-[#C9A24B] tabular-nums">
                    <Star className="w-4 h-4 fill-[#C9A24B] text-[#C9A24B]" />
                    <span>{barber.rating.toFixed(1)}</span>
                    <span className="text-xs font-normal text-[#F4EFE6]/55">
                      ({barber.reviewsCount})
                    </span>
                  </div>
                </div>

                <p className="text-sm font-semibold text-[#C9A24B]/90 mt-1">
                  {barber.specialty}
                </p>

                <div className="mt-2.5 flex items-center gap-2 text-xs text-[#F4EFE6]/65">
                  <Award className="w-3.5 h-3.5 text-[#C9A24B]" />
                  <span>خبرة {barber.experienceYears} سنوات</span>
                </div>

                <p className="text-sm text-[#F4EFE6]/75 mt-3 leading-relaxed">
                  {barber.bio}
                </p>
              </div>

              <JewelButton
                variant="gold"
                size="md"
                fullWidth
                onClick={() => onBookBarber(barber)}
              >
                <span>احجز مع {barber.name.split(' ')[0]}</span>
                <ArrowLeft className="w-4 h-4" />
              </JewelButton>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
