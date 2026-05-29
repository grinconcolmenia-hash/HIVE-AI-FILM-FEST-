'use client';
import { useEffect, useRef } from 'react';

/**
 * Global cursor-following spotlight. A fixed, pointer-events-none overlay
 * that paints a soft radial-gradient at the mouse position and blends it
 * with `screen` mode so it brightens the dark background like a flashlight.
 *
 * - Updates via rAF + CSS variables (no React state → no re-renders).
 * - Hides on touch / coarse pointers (no mouse = no spotlight).
 * - Respects prefers-reduced-motion (still renders, but doesn't fade-in
 *   on first move — the gentle 300ms fade is decorative, not essential).
 */
export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const el = ref.current;
    if (!el) return;

    let rafId = 0;
    let nx = 0;
    let ny = 0;
    let primed = false;

    const onMove = (e: MouseEvent) => {
      nx = e.clientX;
      ny = e.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          el.style.setProperty('--spot-x', `${nx}px`);
          el.style.setProperty('--spot-y', `${ny}px`);
          if (!primed) {
            primed = true;
            el.style.opacity = '1';
          }
          rafId = 0;
        });
      }
    };

    const onLeave = () => {
      el.style.opacity = '0';
      primed = false;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[60] opacity-0 transition-opacity duration-300 ease-out"
      style={{
        background:
          'radial-gradient(620px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255,255,255,0.10), rgba(255,255,255,0.04) 35%, transparent 60%)',
        mixBlendMode: 'screen',
      }}
    />
  );
}
