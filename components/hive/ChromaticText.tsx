import { cn } from '@/lib/utils';
import type { ElementType, ReactNode } from 'react';

type Props = {
  as?: 'h1' | 'h2' | 'h3' | 'span' | 'div';
  children: ReactNode;
  className?: string;
  /** Disable the chromatic shift (use for static contexts) */
  flat?: boolean;
};

export function ChromaticText({ as: As = 'h2', children, className, flat = false }: Props) {
  const Tag = As as ElementType;
  const style = flat
    ? undefined
    : { textShadow: '2px 0 0 var(--color-hive-magenta), -2px 0 0 var(--color-hive-cyan)' };
  return (
    <Tag
      className={cn('font-display uppercase text-[var(--color-hive-green)]', className)}
      style={style}
    >
      {children}
    </Tag>
  );
}
