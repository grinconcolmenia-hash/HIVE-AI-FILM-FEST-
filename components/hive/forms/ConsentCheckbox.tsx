'use client';
import Link from 'next/link';
import { useId } from 'react';

type Props = {
  checked: boolean;
  onChange: (value: boolean) => void;
  error?: string;
};

export function ConsentCheckbox({ checked, onChange, error }: Props) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="flex items-start gap-3 font-body text-sm text-white/70 cursor-pointer">
        <input
          id={id}
          type="checkbox"
          className="mt-1 shrink-0 accent-[var(--accent,var(--color-hive-green))]"
          checked={checked}
          onChange={e => onChange(e.target.checked)}
        />
        <span>
          He leído y acepto la{' '}
          <Link
            href="/politica-de-datos"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent,var(--color-hive-green))] underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-hive-cyan)]"
          >
            Política de Tratamiento de Datos Personales
          </Link>{' '}
          y autorizo el tratamiento de mis datos según la Ley 1581 de 2012.
        </span>
      </label>
      {error && <p className="mt-1 text-xs text-[var(--color-hive-magenta)]">{error}</p>}
    </div>
  );
}
