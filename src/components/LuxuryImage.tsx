import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface LuxuryImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export function LuxuryImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  loading = 'lazy',
}: LuxuryImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#18181B] via-[#131316] to-[#0E0E10] text-center p-4 select-none overflow-hidden ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 35%, rgba(201, 162, 75, 0.35), transparent 65%)',
          }}
        />
        <div className="relative z-10 w-11 h-11 rounded-full border border-[#C9A24B]/35 bg-[#C9A24B]/10 flex items-center justify-center mb-2">
          <Scissors className="w-5 h-5 text-[#C9A24B]" />
        </div>
        <span className="relative z-10 text-xs font-medium text-[#F4EFE6]/75 max-w-[14ch] truncate">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#141417]">
      {!isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#18181B] to-[#111114] animate-pulse" />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`${className} transition-opacity duration-500 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
