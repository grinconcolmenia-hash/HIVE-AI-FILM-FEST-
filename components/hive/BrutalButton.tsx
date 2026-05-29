'use client';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Props = {
  variant: 'primary' | 'ghost';
  href?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  className?: string;
  children: ReactNode;
  disabled?: boolean;
};

export function BrutalButton({ variant, href, type = 'button', onClick, className, children, disabled }: Props) {
  const styles = cn(
    'inline-flex items-center justify-center font-mono uppercase font-semibold text-[11px] tracking-[0.25em] px-7 py-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-hive-cyan)] active:translate-y-[1px]',
    'transition-[transform,background-color,color] duration-150 ease-out',
    variant === 'primary' && 'bg-[var(--color-hive-green)] text-[var(--color-hive-black)] border-2 border-[var(--color-hive-green)] hover:scale-[1.02] hover:bg-[#1aff8c]',
    variant === 'ghost' && 'bg-transparent text-[var(--color-hive-green)] border-2 border-[var(--color-hive-green)] hover:bg-[var(--color-hive-green)] hover:text-[var(--color-hive-black)]',
    disabled && 'opacity-50 pointer-events-none',
    className,
  );
  if (href) return <Link href={href} className={styles}>{children}</Link>;
  return <button type={type} onClick={onClick} disabled={disabled} className={styles}>{children}</button>;
}
