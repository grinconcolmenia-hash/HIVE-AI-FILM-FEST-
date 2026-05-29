'use client';
import { useEffect, useRef } from 'react';

/**
 * Background image hidden under a near-opaque black overlay. A radial
 * mask centered on the cursor cuts a hole in the overlay so the image
 * shows only inside that circle — like a flashlight revealing a frame.
 *
 * Place inside a `position: relative` parent. Component fills with
 * `absolute inset-0` and is `pointer-events-none` so it never blocks
 * clicks on the hero content layered above it.
 */
type Props = {
  imageSrc: string;
  /** Radius in px of the fully-revealed inner zone. Default 80. */
  innerRadius?: number;
  /** Radius in px where the overlay becomes fully opaque. Default 360. */
  outerRadius?: number;
};

export function HeroBackgroundReveal({ imageSrc, innerRadius = 80, outerRadius = 360 }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const wrap = wrapRef.current;
    if (!wrap) return;
    const section = wrap.parentElement;
    if (!section) return;

    let rafId = 0;
    let nx = -9999;
    let ny = -9999;

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      nx = e.clientX - rect.left;
      ny = e.clientY - rect.top;
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          wrap.style.setProperty('--rx', `${nx}px`);
          wrap.style.setProperty('--ry', `${ny}px`);
          rafId = 0;
        });
      }
    };

    const onLeave = () => {
      wrap.style.setProperty('--rx', `-9999px`);
      wrap.style.setProperty('--ry', `-9999px`);
    };

    section.addEventListener('mousemove', onMove);
    section.addEventListener('mouseleave', onLeave);
    return () => {
      section.removeEventListener('mousemove', onMove);
      section.removeEventListener('mouseleave', onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const maskGradient = `radial-gradient(circle ${outerRadius}px at var(--rx, -9999px) var(--ry, -9999px), transparent 0%, transparent ${innerRadius}px, black ${outerRadius}px)`;

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className="absolute inset-0 pointer-events-none overflow-hidden"
      style={{
        backgroundImage: `url(${imageSrc})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: '#000',
      }}
    >
      {/* Black overlay with a radial hole cut by mask-image */}
      <div
        className="absolute inset-0 bg-black"
        style={{
          maskImage: maskGradient,
          WebkitMaskImage: maskGradient,
          maskMode: 'alpha',
          WebkitMaskMode: 'alpha',
        } as React.CSSProperties}
      />
      {/* Gentle global tint so the revealed image stays moody, not flat */}
      <div className="absolute inset-0 bg-black/30 mix-blend-multiply" />
    </div>
  );
}
