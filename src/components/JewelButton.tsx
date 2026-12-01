import { ButtonHTMLAttributes, ReactNode } from 'react';

export type JewelVariant = 'gold' | 'black';
export type JewelSize = 'xs' | 'sm' | 'md' | 'lg' | 'icon';

interface JewelButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: JewelVariant;
  size?: JewelSize;
  compactRim?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
  faceClassName?: string;
}

const FACE_SIZE_CLASSES: Record<JewelSize, string> = {
  xs: 'px-3 py-1 text-[11px] gap-1 min-h-[28px]',
  sm: 'px-4 py-1.5 text-xs gap-1.5 min-h-[34px]',
  md: 'px-5 py-2.5 text-sm gap-2 min-h-[40px]',
  lg: 'px-7 py-3 text-base gap-2 min-h-[46px]',
  icon: 'w-9 h-9 p-0',
};

export function JewelButton({
  variant = 'gold',
  size = 'md',
  compactRim = false,
  fullWidth = false,
  className = '',
  faceClassName = '',
  type = 'button',
  children,
  ...props
}: JewelButtonProps) {
  return (
    <button
      type={type}
      className={`jewel-btn ${compactRim ? 'jewel-btn-compact' : ''} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      {...props}
    >
      <span
        className={`jewel-face ${
          variant === 'gold' ? 'jewel-face-gold' : 'jewel-face-black'
        } ${FACE_SIZE_CLASSES[size]} ${faceClassName}`}
      >
        <span aria-hidden="true" className="jewel-gloss" />
        <span className="relative z-10 inline-flex items-center justify-center gap-1.5 w-full">
          {children}
        </span>
      </span>
    </button>
  );
}
