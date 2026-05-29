import { ChromaticText } from '@/components/hive/ChromaticText';
import { GlitchDivider } from '@/components/hive/GlitchDivider';
import { SectionLabel } from '@/components/hive/SectionLabel';
import { Reveal } from '@/components/hive/Reveal';
import { copy } from '@/content/copy';

export function Manifesto() {
  return (
    <section className="px-6 md:px-12 lg:px-16 py-24 md:py-40 max-w-[1400px] mx-auto">
      <SectionLabel num="02" title="MANIFIESTO" />

      <div className="grid md:grid-cols-12 gap-8 md:gap-12">
        <div className="md:col-span-7 md:col-start-2 space-y-6 md:space-y-8">
          {copy.manifesto.body.map((p, i) => (
            <Reveal
              key={i}
              delay={i * 0.12}
              y={32}
              as="p"
              className="font-body text-[length:var(--text-lede)] text-white/85 leading-relaxed"
            >
              {p}
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={0.1} y={48} className="mt-20 md:mt-32 max-w-[1100px]">
        <ChromaticText
          as="h2"
          className="text-[length:var(--text-display)] leading-[0.9] tracking-[0.01em]"
        >
          {copy.manifesto.anchor}
        </ChromaticText>
      </Reveal>

      <GlitchDivider className="mt-20 md:mt-32" />
    </section>
  );
}
