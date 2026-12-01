import { useState } from 'react';
import { GalleryPair } from '../types';
import { JewelButton } from './JewelButton';
import { LuxuryImage } from './LuxuryImage';

interface BeforeAfterCardProps {
  item: GalleryPair;
}

export function BeforeAfterCard({ item }: BeforeAfterCardProps) {
  const [viewMode, setViewMode] = useState<'after' | 'before'>('after');

  return (
    <article className="bg-[#18181B] border border-[#C9A24B]/20 rounded-2xl overflow-hidden flex flex-col">
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            viewMode === 'before' ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <LuxuryImage
            src={item.beforeUrl}
            alt={`${item.title} - قبل`}
            fallbackLabel="قبل الحلاقة"
            className="w-full h-full object-cover"
          />
        </div>
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            viewMode === 'after' ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <LuxuryImage
            src={item.afterUrl}
            alt={`${item.title} - بعد`}
            fallbackLabel="بعد الحلاقة"
            className="w-full h-full object-cover"
          />
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-t from-[#0E0E10]/90 via-transparent to-[#0E0E10]/30 pointer-events-none"
        />

        <div className="absolute top-3 inset-x-3 z-30 flex items-center gap-2">
          <JewelButton
            variant={viewMode === 'after' ? 'gold' : 'black'}
            size="xs"
            onClick={() => setViewMode('after')}
          >
            بعد
          </JewelButton>
          <JewelButton
            variant={viewMode === 'before' ? 'gold' : 'black'}
            size="xs"
            onClick={() => setViewMode('before')}
          >
            قبل
          </JewelButton>
        </div>

        <div className="absolute bottom-3 inset-x-3 z-30">
          <h3 className="text-sm font-bold text-[#F4EFE6] leading-snug">
            {item.title}
          </h3>
          <p className="text-xs text-[#C9A24B]/90 mt-0.5">
            بلمسة {item.barberName}
          </p>
        </div>
      </div>
    </article>
  );
}
