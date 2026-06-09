'use client';
import { useState, useId } from 'react';
import { creatorSchema, type CreatorRegistration } from '@/lib/validation';
import { BrutalButton } from '@/components/hive/BrutalButton';
import { ConsentCheckbox } from '@/components/hive/forms/ConsentCheckbox';
import { copy } from '@/content/copy';

const TOOL_OPTIONS = [
  { value: 'sora', label: 'Sora' },
  { value: 'runway', label: 'Runway' },
  { value: 'veo', label: 'Veo' },
  { value: 'midjourney', label: 'Midjourney' },
  { value: 'stable-diffusion', label: 'Stable Diffusion' },
  { value: 'kling', label: 'Kling' },
  { value: 'pika', label: 'Pika' },
  { value: 'other', label: 'Otra' },
] as const;

export function FormCreator() {
  const nameId = useId();
  const emailId = useId();
  const cityId = useId();
  const levelId = useId();
  const portfolioId = useId();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [cityCountry, setCityCountry] = useState('');
  const [experienceLevel, setExperienceLevel] = useState<CreatorRegistration['experienceLevel']>('beginner');
  const [tools, setTools] = useState<CreatorRegistration['tools']>([]);
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  function toggleTool(value: CreatorRegistration['tools'][number]) {
    setTools(prev => prev.includes(value) ? prev.filter(t => t !== value) : [...prev, value]);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    const candidate = { role: 'creator' as const, name, email, cityCountry, experienceLevel, tools, portfolioUrl, consent };
    const parsed = creatorSchema.safeParse(candidate);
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
    return <p id="creator" className="font-body text-[var(--color-hive-green)]">{copy.forms.creator.success}</p>;
  }

  const inputCls = 'w-full bg-transparent border border-white/15 px-3 py-2 font-body text-sm focus:outline-none focus:border-[var(--color-hive-green)]';
  const labelCls = 'block font-mono text-[11px] uppercase tracking-[0.2em] text-white/55 mb-1';
  const errCls = 'mt-1 text-xs text-[var(--color-hive-magenta)]';

  return (
    <form id="creator" onSubmit={onSubmit} className="space-y-4">
      <h3 className="font-subtitle text-[length:var(--text-subtitle)] text-[var(--color-hive-green)]">{copy.forms.creator.eyebrow}</h3>
      <ul className="font-body text-sm text-white/65 space-y-1 list-disc list-inside">
        {copy.forms.creator.bullets.map(b => <li key={b}>{b}</li>)}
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
        <label htmlFor={cityId} className={labelCls}>Ciudad / País</label>
        <input id={cityId} className={inputCls} value={cityCountry} onChange={e => setCityCountry(e.target.value)} />
        {errors.cityCountry && <p className={errCls}>{errors.cityCountry}</p>}
      </div>

      <div>
        <label htmlFor={levelId} className={labelCls}>Nivel de experiencia con IA</label>
        <select id={levelId} className={inputCls} value={experienceLevel} onChange={e => setExperienceLevel(e.target.value as CreatorRegistration['experienceLevel'])}>
          <option value="beginner">Principiante</option>
          <option value="intermediate">Intermedio</option>
          <option value="advanced">Avanzado</option>
        </select>
      </div>

      <fieldset>
        <legend className={labelCls}>Herramientas que usas</legend>
        <div className="grid grid-cols-2 gap-2">
          {TOOL_OPTIONS.map(opt => (
            <label key={opt.value} className="flex items-center gap-2 font-body text-sm text-white/80">
              <input
                type="checkbox"
                aria-label={opt.label}
                checked={tools.includes(opt.value)}
                onChange={() => toggleTool(opt.value)}
              />
              {opt.label}
            </label>
          ))}
        </div>
        {errors.tools && <p className={errCls}>{errors.tools}</p>}
      </fieldset>

      <div>
        <label htmlFor={portfolioId} className={labelCls}>Portfolio (opcional)</label>
        <input id={portfolioId} className={inputCls} value={portfolioUrl} onChange={e => setPortfolioUrl(e.target.value)} placeholder="https://..." />
        {errors.portfolioUrl && <p className={errCls}>{errors.portfolioUrl}</p>}
      </div>

      <ConsentCheckbox checked={consent} onChange={setConsent} error={errors.consent} />
      <BrutalButton type="submit" variant="primary" disabled={status === 'submitting'}>
        {copy.forms.creator.submit}
      </BrutalButton>
      {status === 'error' && <p className={errCls}>Algo falló. Intenta de nuevo.</p>}
    </form>
  );
}
