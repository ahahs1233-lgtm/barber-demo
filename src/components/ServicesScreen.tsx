import { ArrowLeft, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES, formatIQD } from '../data/barbershopData';
import { Service } from '../types';
import { JewelButton } from './JewelButton';
import { LuxuryImage } from './LuxuryImage';

interface ServicesScreenProps {
  onBookService: (service: Service) => void;
}

export function ServicesScreen({ onBookService }: ServicesScreenProps) {
  return (
    <div className="max-w-5xl mx-auto px-5 pt-7 pb-12">
      <header className="mb-7">
        <p className="text-xs font-semibold text-[#C9A24B] mb-1">قائمة الأسعار والباقات</p>
        <h1 className="text-3xl font-extrabold text-[#F4EFE6]">خدمات الفارس</h1>
        <p className="text-sm text-[#F4EFE6]/70 mt-1.5 max-w-xl">
          جميع الخدمات تشمل استشارة سريعة لاختيار الأسلوب الأنسب وتُقدم بأدوات معقمة بالكامل.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SERVICES.map((service, index) => (
          <motion.article
            key={service.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.04 }}
            className="bg-[#18181B] border border-[#C9A24B]/20 rounded-2xl overflow-hidden flex flex-col sm:flex-row"
          >
            <div className="h-48 sm:h-auto sm:w-40 shrink-0 overflow-hidden">
              <LuxuryImage
                src={service.imageUrl}
                alt={service.name}
                fallbackLabel={service.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-lg font-extrabold text-[#F4EFE6]">
                    {service.name}
                  </h2>
                  <span className="text-base font-extrabold text-[#C9A24B] tabular-nums whitespace-nowrap">
                    {formatIQD(service.priceIQD)}
                  </span>
                </div>

                <p className="text-xs text-[#F4EFE6]/60 mt-1.5 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#C9A24B]" />
                  <span>المدة: {service.durationLabel}</span>
                </p>

                <p className="text-sm text-[#F4EFE6]/75 mt-2.5 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <JewelButton
                variant="gold"
                size="md"
                fullWidth
                onClick={() => onBookService(service)}
              >
                <span>احجز الخدمة</span>
                <ArrowLeft className="w-4 h-4" />
              </JewelButton>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
