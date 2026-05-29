import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  alt: string;
  variant?: 'm4' | 'm2';
  size?: number;
  animated?: boolean;
  className?: string;
};

export function PixelLogo({ alt, variant = 'm4', size = 320, animated = true, className }: Props) {
  const src = variant === 'm4' ? '/logo-m4.png' : '/logo-m2.png';
  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      priority
      className={cn(
        '[image-rendering:pixelated]',
        animated && 'animate-[hive-ondeo_5s_ease-in-out_infinite]',
        className,
      )}
    />
  );
}
