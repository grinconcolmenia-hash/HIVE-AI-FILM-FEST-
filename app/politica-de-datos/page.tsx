import type { Metadata } from 'next';
import { legal } from '@/content/legal';

export const metadata: Metadata = {
  title: 'Política de Tratamiento de Datos · HIVE AI Film Fest',
  description: 'Política de tratamiento de datos personales conforme a la Ley 1581 de 2012 (Colombia).',
};

export default function PoliticaDatosPage() {
  return (
    <main className="px-6 md:px-12 lg:px-16 py-20 md:py-28">
      <article className="max-w-3xl mx-auto">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/45">
          {legal.jurisdiction} · {legal.lawRef}
        </p>
        <h1 className="mt-4 font-subtitle text-[length:var(--text-subtitle)] text-[var(--color-hive-green)]">
          {legal.title}
        </h1>
        <p className="mt-6 font-body text-sm md:text-base leading-relaxed text-white/70">
          {legal.intro}
        </p>

        <div className="mt-12 space-y-12">
          {legal.sections.map(section => (
            <section key={section.num}>
              <h2 className="font-mono text-[13px] uppercase tracking-[0.25em] text-white/85">
                <span aria-hidden="true" className="text-[var(--color-hive-cyan)] mr-3">{section.num}</span>
                {section.title}
              </h2>
              <div className="mt-4 space-y-3">
                {section.paragraphs.map((p, i) => (
                  <p key={i} className="font-body text-sm leading-relaxed text-white/65">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-2 space-y-2 list-disc list-inside font-body text-sm leading-relaxed text-white/65">
                    {section.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-16 font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">
          Vigente desde {legal.effectiveDate} · Contacto: {legal.contactEmail}
        </p>
      </article>
    </main>
  );
}
