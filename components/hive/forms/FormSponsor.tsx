'use client';
import { useState, useId } from 'react';
import { sponsorSchema, type SponsorRegistration } from '@/lib/validation';
import { BrutalButton } from '@/components/hive/BrutalButton';
import { ConsentCheckbox } from '@/components/hive/forms/ConsentCheckbox';
import { copy } from '@/content/copy';

const TIER_OPTIONS: { value: SponsorRegistration['tier']; label: string }[] = [
  { value: 'mecenas', label: 'Mecenas (top tier)' },
  { value: 'aliado',  label: 'Aliado' },
  { value: 'patron',  label: 'Patrón' },
  { value: 'unsure',  label: 'Aún no sé — recomiéndenme' },
];

export function FormSponsor() {
  const companyId = useId();
  const nameId = useId();
  const emailId = useId();
  const tierId = useId();
  const messageId = useId();

  const [company, setCompany] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [tier, setTier] = useState<SponsorRegistration['tier']>('unsure');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    const parsed = sponsorSchema.safeParse({
      role: 'sponsor' as const,
      company,
      name,
      email,
      tier,
      message: message || undefined,
      consent,
    });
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
    return <p id="sponsor" className="font-body text-[var(--color-hive-magenta)]">{copy.forms.sponsor.success}</p>;
  }

  const inputCls = 'w-full bg-transparent border border-white/15 px-3 py-2 font-body text-sm focus:outline-none focus:border-[var(--color-hive-magenta)]';
  const labelCls = 'block font-mono text-[11px] uppercase tracking-[0.2em] text-white/55 mb-1';
  const errCls = 'mt-1 text-xs text-[var(--color-hive-magenta)]';

  return (
    <form id="sponsor" onSubmit={onSubmit} className="space-y-4" style={{ ['--accent' as string]: 'var(--color-hive-magenta)' }}>
      <h3 className="font-subtitle text-[length:var(--text-subtitle)] text-[var(--color-hive-magenta)]">{copy.forms.sponsor.eyebrow}</h3>
      <ul className="font-body text-sm text-white/65 space-y-1 list-disc list-inside">
        {copy.forms.sponsor.bullets.map(b => <li key={b}>{b}</li>)}
      </ul>

      <div>
        <label htmlFor={companyId} className={labelCls}>Empresa / Marca / Fondo</label>
        <input id={companyId} className={inputCls} value={company} onChange={e => setCompany(e.target.value)} />
        {errors.company && <p className={errCls}>{errors.company}</p>}
      </div>

      <div>
        <label htmlFor={nameId} className={labelCls}>Tu nombre y cargo</label>
        <input id={nameId} className={inputCls} value={name} onChange={e => setName(e.target.value)} placeholder="Ej. María Pérez · Marketing Director" />
        {errors.name && <p className={errCls}>{errors.name}</p>}
      </div>

      <div>
        <label htmlFor={emailId} className={labelCls}>Email corporativo</label>
        <input id={emailId} type="email" className={inputCls} value={email} onChange={e => setEmail(e.target.value)} />
        {errors.email && <p className={errCls}>{errors.email}</p>}
      </div>

      <div>
        <label htmlFor={tierId} className={labelCls}>Categoría de interés</label>
        <select id={tierId} className={inputCls} value={tier} onChange={e => setTier(e.target.value as SponsorRegistration['tier'])}>
          {TIER_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={messageId} className={labelCls}>Mensaje (opcional)</label>
        <textarea
          id={messageId}
          className={`${inputCls} min-h-[100px] resize-y`}
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder="Contanos qué buscás del festival, presupuesto aproximado, o cualquier idea de activación que tengas en mente."
        />
        {errors.message && <p className={errCls}>{errors.message}</p>}
      </div>

      <ConsentCheckbox checked={consent} onChange={setConsent} error={errors.consent} />
      <BrutalButton type="submit" variant="ghost" disabled={status === 'submitting'}>
        {copy.forms.sponsor.submit}
      </BrutalButton>
      {status === 'error' && <p className={errCls}>Algo falló. Intenta de nuevo.</p>}
    </form>
  );
}
