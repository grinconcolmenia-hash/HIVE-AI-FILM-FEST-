import { Hero } from '@/components/hive/sections/Hero';
import { Manifesto } from '@/components/hive/sections/Manifesto';
import { Footer } from '@/components/hive/sections/Footer';
import { FormCreator } from '@/components/hive/forms/FormCreator';
import { FormAudience } from '@/components/hive/forms/FormAudience';
import { SectionLabel } from '@/components/hive/SectionLabel';
import { Reveal } from '@/components/hive/Reveal';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Manifesto />

      <section
        id="forms"
        className="px-6 md:px-12 lg:px-16 py-24 md:py-32 max-w-[1400px] mx-auto"
      >
        <SectionLabel num="03" title="SUMARSE" />
        <div className="grid gap-16 md:gap-24 md:grid-cols-2">
          <Reveal delay={0} y={32}>
            <FormCreator />
          </Reveal>
          <Reveal delay={0.15} y={32}>
            <FormAudience />
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
