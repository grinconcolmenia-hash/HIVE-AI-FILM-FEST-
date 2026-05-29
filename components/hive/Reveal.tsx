'use client';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import type { ReactNode, ElementType } from 'react';

type Props = {
  children: ReactNode;
  /** Stagger delay in seconds */
  delay?: number;
  /** Initial Y offset in px before reveal */
  y?: number;
  /** Tag to render */
  as?: 'div' | 'section' | 'span' | 'p' | 'li' | 'h2' | 'h3';
  className?: string;
  /** Margin around the viewport intersection root, e.g. "-10% 0px" */
  rootMargin?: string;
};

const variants: Variants = {
  hidden: { opacity: 0, y: 'var(--y, 24px)' as unknown as number },
  shown: { opacity: 1, y: 0 },
};

/**
 * Fade + slide-up wrapper that fires once when the element enters the viewport.
 * Respects prefers-reduced-motion. Animates only opacity + transform (skill rule).
 */
export function Reveal({ children, delay = 0, y = 24, as = 'div', className, rootMargin = '-10% 0px' }: Props) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as as keyof typeof motion] as ElementType;

  if (reduce) {
    const Tag = as as ElementType;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      style={{ ['--y' as never]: `${y}px` }}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: rootMargin }}
      variants={variants}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  );
}
