'use client';
import { useState, useId } from 'react';
import { audienceSchema } from '@/lib/validation';
import { BrutalButton } from '@/components/hive/BrutalButton';
import { ConsentCheckbox } from '@/components/hive/forms/ConsentCheckbox';
import { copy } from '@/content/copy';

export function FormAudience() {
  const nameId = useId();
  const emailId = useId();
  const cityId = useId();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    const parsed = audienceSchema.safeParse({ role: 'audience' as const, name, email, city: city || undefined, consent });
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0]?.toString() ?? '_';
        fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }
    setStatus('submitting');
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return <p id="audience" className="font-body text-[var(--color-hive-cyan)]">{copy.forms.audience.success}</p>;
  }

  const inputCls = 'w-full bg-transparent border border-white/15 px-3 py-2 font-body text-sm focus:outline-none focus:border-[var(--color-hive-cyan)]';
  const labelCls = 'block font-mono text-[11px] uppercase tracking-[0.2em] text-white/55 mb-1';
  const errCls = 'mt-1 text-xs text-[var(--color-hive-magenta)]';

  return (
    <form id="audience" onSubmit={onSubmit} className="space-y-4" style={{ ['--accent' as string]: 'var(--color-hive-cyan)' }}>
      <h3 className="font-subtitle text-[length:var(--text-subtitle)] text-[var(--color-hive-cyan)]">{copy.forms.audience.eyebrow}</h3>
      <ul className="font-body text-sm text-white/65 space-y-1 list-disc list-inside">
        {copy.forms.audience.bullets.map(b => <li key={b}>{b}</li>)}
      </ul>

      <div>
        <label htmlFor={nameId} className={labelCls}>Nombre</label>
        <input id={nameId} className={inputCls} value={name} onChange={e => setName(e.target.value)} />
        {errors.name && <p className={errCls}>{errors.name}</p>}
      </div>

      <div>
        <label htmlFor={emailId} className={labelCls}>Email</label>
        <input id={emailId} type="email" className={inputCls} value={email} onChange={e => setEmail(e.target.value)} />
        {errors.email && <p className={errCls}>{errors.email}</p>}
      </div>

      <div>
        <label htmlFor={cityId} className={labelCls}>Ciudad (opcional)</label>
        <input id={cityId} className={inputCls} value={city} onChange={e => setCity(e.target.value)} />
      </div>

      <ConsentCheckbox checked={consent} onChange={setConsent} error={errors.consent} />
      <BrutalButton type="submit" variant="ghost" disabled={status === 'submitting'}>
        {copy.forms.audience.submit}
      </BrutalButton>
      {status === 'error' && <p className={errCls}>Algo falló. Intenta de nuevo.</p>}
    </form>
  );
}
