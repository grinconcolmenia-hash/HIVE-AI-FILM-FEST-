import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function Stamp({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-block font-display uppercase text-[11px] tracking-[0.3em] text-[var(--color-hive-green)] border border-[var(--color-hive-green)]/40 px-2 py-1',
        className,
      )}
    >
      {children}
    </span>
  );
}
