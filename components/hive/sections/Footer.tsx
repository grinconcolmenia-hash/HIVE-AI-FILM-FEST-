import Link from 'next/link';
import { Stamp } from '@/components/hive/Stamp';
import { SectionLabel } from '@/components/hive/SectionLabel';
import { copy } from '@/content/copy';

export function Footer() {
  return (
    <footer className="px-6 md:px-12 lg:px-16 py-20 md:py-28 border-t border-white/15">
      <div className="max-w-[1400px] mx-auto">
        <SectionLabel num="04" title="COLOFÓN" />

        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[12px] md:text-[14px] uppercase tracking-[0.3em] text-white/70">
              {copy.footer.byline}
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.25em] text-white/45">
              {copy.footer.edition}
            </p>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <a
              href={`mailto:${copy.footer.contact}`}
              className="font-body text-base md:text-lg text-[var(--color-hive-green)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-hive-cyan)]"
            >
              {copy.footer.contact}
            </a>
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/55">
              {copy.footer.socialHandle}
            </span>
            <Link
              href="/politica-de-datos"
              className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40 hover:text-white/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-hive-cyan)]"
            >
              Política de Datos
            </Link>
          </div>
        </div>

        <div className="mt-16 md:mt-24 flex justify-center">
          <Stamp className="text-[12px] tracking-[0.4em] px-4 py-2">HIVE.AI.FILM.FEST</Stamp>
        </div>

        <p className="mt-10 text-center font-mono text-[9px] md:text-[10px] leading-[1.7] tracking-[0.08em] text-white/30 max-w-3xl mx-auto">
          Personajes y marcas mencionados son propiedad de sus respectivos titulares
          (© The Walt Disney Company, Pixar, Warner Bros. / DC Comics, 20th Century Studios).
          Imágenes de referencia con fines ilustrativos y editoriales; sin afiliación,
          patrocinio ni respaldo de dichos titulares.
        </p>
      </div>
    </footer>
  );
}
