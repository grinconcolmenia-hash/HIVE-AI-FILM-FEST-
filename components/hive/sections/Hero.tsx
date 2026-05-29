import { ChromaticText } from '@/components/hive/ChromaticText';
import { PixelLogo } from '@/components/hive/PixelLogo';
import { BrutalButton } from '@/components/hive/BrutalButton';
import { Stamp } from '@/components/hive/Stamp';
import { SectionLabel } from '@/components/hive/SectionLabel';
import { Reveal } from '@/components/hive/Reveal';
import { DecryptedText } from '@/components/hive/DecryptedText';
import { HeroBackgroundReveal } from '@/components/hive/HeroBackgroundReveal';
import { copy } from '@/content/copy';

// Brand-tuned scrambler character set: hex digits + brackets + tech symbols.
// Reads as "machine output" instead of generic random letters.
const HIVE_CHARS = '0123456789ABCDEF{}<>/_*+#@$%&!?█▓▒░';

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col px-6 md:px-12 lg:px-16 pt-10 md:pt-14 pb-12 overflow-hidden bg-black">
      {/* Cursor-revealed background image */}
      <HeroBackgroundReveal imageSrc="/hero-bg.png" innerRadius={50} outerRadius={260} />

      {/* Top stamp — edition info */}
      <div className="relative z-10 flex justify-between items-start">
        <SectionLabel num="01" title="HIVE / AI FILM FEST" />
        <Stamp>{copy.hero.eyebrow}</Stamp>
      </div>

      {/* Main hero content — editorial scale */}
      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-[1400px] mx-auto w-full text-center md:text-left">
        <Reveal delay={0.05} y={32} className="md:max-w-[80%]">
          <div className="flex items-center gap-6 md:gap-10 mb-8 md:mb-12 justify-center md:justify-start">
            <PixelLogo alt="HIVE AI FILM FEST" size={140} />
            <div className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-white/40 max-w-[200px]">
              FESTIVAL DE CORTOMETRAJES GENERADOS CON INTELIGENCIA ARTIFICIAL
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15} y={48}>
          <ChromaticText
            as="h1"
            className="text-[length:var(--text-display-lg)] leading-[0.88] tracking-[0.01em] block"
          >
            <DecryptedText
              text={copy.hero.wordmarkLine1}
              animateOn="view"
              sequential
              revealDirection="start"
              speed={200}
              characters={HIVE_CHARS}
              parentClassName="block"
            />
          </ChromaticText>
        </Reveal>

        <Reveal delay={0.35} y={48}>
          <ChromaticText
            as="h1"
            className="text-[length:var(--text-display-lg)] leading-[0.88] tracking-[0.01em] block"
          >
            <DecryptedText
              text={copy.hero.wordmarkLine2}
              animateOn="view"
              sequential
              revealDirection="start"
              speed={150}
              characters={HIVE_CHARS}
              parentClassName="block"
            />
          </ChromaticText>
        </Reveal>

        <Reveal delay={0.4} y={24} as="p" className="mt-8 md:mt-10 font-subtitle text-[length:var(--text-lede)] text-white/85 max-w-2xl mx-auto md:mx-0">
          {copy.hero.tagline}
        </Reveal>

        <Reveal delay={0.55} y={24}>
          <div className="mt-10 md:mt-14 flex flex-wrap gap-4 justify-center md:justify-start">
            <BrutalButton variant="primary" href="#creator">{copy.hero.ctaCreator}</BrutalButton>
            <BrutalButton variant="ghost" href="#audience">{copy.hero.ctaAudience}</BrutalButton>
          </div>
        </Reveal>
      </div>

      {/* Bottom ticker — scroll hint */}
      <div className="relative z-10 mt-12 md:mt-16 pt-6 border-t border-white/15 flex flex-wrap gap-3 justify-between items-end font-mono text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-white/50">
        <span className="text-[var(--color-hive-green)]">›&nbsp;&nbsp;SCROLL · MANIFIESTO</span>
        <span>EDITION 01 · 2026 · COLOMBIA · BY COLMEN IA</span>
      </div>
    </section>
  );
}
