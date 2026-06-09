# Política de Tratamiento de Datos — Plan de Implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Añadir una pantalla pública con la Política de Tratamiento de Datos (Ley 1581/2012) y un consentimiento obligatorio en los 3 formularios, registrando la autorización en Airtable como prueba.

**Architecture:** Ruta dedicada `/politica-de-datos` (Server Component) que renderiza contenido legal centralizado en `content/legal.ts`. Un `ConsentCheckbox` reutilizable se añade a los 3 forms; la validación (`consent: literal(true)`) corre en cliente (Zod) y servidor (route handler), que mapea `Consent` + `Consent At` a Airtable.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript, Zod 4, Tailwind 4, Vitest + Testing Library (jsdom).

**Convenciones del repo verificadas:**
- Tests viven en `tests/**/*.test.{ts,tsx}`, alias `@` → raíz del proyecto, setup `tests/setup.ts`.
- Comando de test: `npm test` (= `vitest run`).
- Forms construyen un objeto `candidate`, hacen `schema.safeParse`, y mapean issues por `path[0]` → `errors[key]`.
- Estética: clases CSS vars `--color-hive-green/cyan/magenta`, `--accent` por form.

---

## File Structure

| Archivo | Acción | Responsabilidad |
|---|---|---|
| `lib/validation.ts` | Modificar | Añadir `consent: z.literal(true)` a los 3 esquemas. |
| `content/legal.ts` | Crear | Contenido legal estructurado (responsable + 10 secciones). |
| `app/politica-de-datos/page.tsx` | Crear | Pantalla pública que renderiza `legal`. |
| `components/hive/forms/ConsentCheckbox.tsx` | Crear | Checkbox reutilizable con enlace a la política. |
| `components/hive/forms/FormCreator.tsx` | Modificar | Añadir estado `consent` + checkbox. |
| `components/hive/forms/FormAudience.tsx` | Modificar | Añadir estado `consent` + checkbox. |
| `components/hive/forms/FormSponsor.tsx` | Modificar | Añadir estado `consent` + checkbox. |
| `app/api/register/route.ts` | Modificar | Mapear `Consent` + `Consent At` a Airtable. |
| `components/hive/sections/Footer.tsx` | Modificar | Enlace "Política de Datos". |
| `tests/validation-consent.test.ts` | Crear | Tests Zod del consentimiento. |
| `tests/register-consent.test.ts` | Crear | Test del route handler. |
| `tests/consent-checkbox.test.tsx` | Crear | Test de render del checkbox. |
| `tests/politica-page.test.tsx` | Crear | Test de render de la pantalla. |

---

## Task 1: Consentimiento en los esquemas Zod

**Files:**
- Modify: `lib/validation.ts`
- Test: `tests/validation-consent.test.ts`

- [ ] **Step 1: Write the failing test**

Create `tests/validation-consent.test.ts`:

```ts
import { describe, it, expect } from 'vitest';
import { creatorSchema, audienceSchema, sponsorSchema } from '@/lib/validation';

const creatorBase = {
  role: 'creator' as const,
  name: 'Ana',
  email: 'ana@example.co',
  cityCountry: 'Bogotá, Colombia',
  experienceLevel: 'beginner' as const,
  tools: ['sora' as const],
};
const audienceBase = { role: 'audience' as const, name: 'Ana', email: 'ana@example.co' };
const sponsorBase = {
  role: 'sponsor' as const,
  company: 'Acme',
  name: 'Ana',
  email: 'ana@example.co',
  tier: 'aliado' as const,
};

describe('consent on registration schemas', () => {
  it('rejects creator without consent', () => {
    expect(creatorSchema.safeParse(creatorBase).success).toBe(false);
  });
  it('rejects creator with consent=false', () => {
    expect(creatorSchema.safeParse({ ...creatorBase, consent: false }).success).toBe(false);
  });
  it('accepts creator with consent=true', () => {
    expect(creatorSchema.safeParse({ ...creatorBase, consent: true }).success).toBe(true);
  });

  it('rejects audience without consent', () => {
    expect(audienceSchema.safeParse(audienceBase).success).toBe(false);
  });
  it('accepts audience with consent=true', () => {
    expect(audienceSchema.safeParse({ ...audienceBase, consent: true }).success).toBe(true);
  });

  it('rejects sponsor without consent', () => {
    expect(sponsorSchema.safeParse(sponsorBase).success).toBe(false);
  });
  it('accepts sponsor with consent=true', () => {
    expect(sponsorSchema.safeParse({ ...sponsorBase, consent: true }).success).toBe(true);
  });

  it('reports the error on the consent path', () => {
    const result = creatorSchema.safeParse({ ...creatorBase, consent: false });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some(i => i.path[0] === 'consent')).toBe(true);
    }
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- tests/validation-consent.test.ts`
Expected: FAIL — `accepts ... with consent=true` cases fail because `consent` isn't in the schema yet (extra keys are stripped, but the "rejects without consent" cases also fail since nothing rejects).

- [ ] **Step 3: Add consent to the three schemas**

In `lib/validation.ts`, add this line as the **last property** inside each of `creatorSchema`, `audienceSchema`, and `sponsorSchema` object definitions (after `howDidYouHear`, after `city`, and after `message` respectively):

```ts
  consent: z.literal(true, { error: 'Debes aceptar la Política de Tratamiento de Datos' }),
```

For example, `audienceSchema` becomes:

```ts
export const audienceSchema = z.object({
  role: z.literal('audience'),
  name: z.string().trim().min(1, 'Nombre requerido').max(120),
  email: z.string().email('Email inválido').max(200),
  city: z.string().max(120).optional(),
  consent: z.literal(true, { error: 'Debes aceptar la Política de Tratamiento de Datos' }),
});
```

Apply the identical `consent` line to `creatorSchema` (after `howDidYouHear`) and `sponsorSchema` (after `message`).

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- tests/validation-consent.test.ts`
Expected: PASS (all cases).

- [ ] **Step 5: Commit**

```bash
git add lib/validation.ts tests/validation-consent.test.ts
git commit -m "feat: require consent on registration schemas"
```

---

## Task 2: Contenido legal centralizado

**Files:**
- Create: `content/legal.ts`

No test (contenido estático puro; se valida al renderizar en Task 4).

- [ ] **Step 1: Create `content/legal.ts`**

```ts
export type LegalSection = {
  num: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export const legal = {
  title: 'Política de Tratamiento de Datos Personales',
  responsible: 'Gabriel Rincón',
  contactEmail: 'g.rincon@colmenia.co',
  jurisdiction: 'Colombia',
  effectiveDate: '8 de junio de 2026',
  lawRef: 'Ley 1581 de 2012 y su Decreto Reglamentario 1377 de 2013',
  intro:
    'HIVE AI Film Fest respeta tu privacidad. Esta Política describe cómo recolectamos, ' +
    'usamos, almacenamos y protegemos tus datos personales, en cumplimiento del régimen ' +
    'colombiano de protección de datos (Ley 1581 de 2012 y Decreto 1377 de 2013). Al ' +
    'entregarnos tus datos y aceptar esta Política, autorizas su tratamiento en los términos aquí descritos.',
  sections: [
    {
      num: '01',
      title: 'Responsable del Tratamiento',
      paragraphs: [
        'El responsable del tratamiento de tus datos personales es Gabriel Rincón, organizador de HIVE AI Film Fest, con domicilio en Colombia.',
        'Para cualquier petición, queja o reclamo (PQR) relacionado con tus datos, puedes escribir a g.rincon@colmenia.co.',
      ],
    },
    {
      num: '02',
      title: 'Definiciones',
      paragraphs: ['Para efectos de esta Política, se entiende por:'],
      bullets: [
        'Titular: persona natural cuyos datos personales son objeto de tratamiento.',
        'Tratamiento: cualquier operación sobre datos personales, como recolección, almacenamiento, uso, circulación o supresión.',
        'Dato sensible: dato que afecta la intimidad del titular o cuyo uso indebido puede generar discriminación (p. ej., imagen o voz de una persona identificable).',
        'Encargado del tratamiento: persona que realiza el tratamiento por cuenta del responsable (p. ej., nuestro proveedor de almacenamiento).',
        'Autorización: consentimiento previo, expreso e informado del titular para tratar sus datos.',
      ],
    },
    {
      num: '03',
      title: 'Datos que recolectamos y finalidad',
      paragraphs: [
        'Recolectamos únicamente los datos que nos entregas voluntariamente al inscribirte, según tu rol:',
      ],
      bullets: [
        'Creador: nombre, correo electrónico, ciudad/país, nivel de experiencia, herramientas de IA, enlace a portafolio y cómo nos conociste. Finalidad: gestionar tu inscripción al open call y la curaduría.',
        'Audiencia: nombre, correo electrónico y ciudad. Finalidad: enviarte información del festival, programa y eventos.',
        'Patrocinador: empresa, nombre, correo electrónico, categoría de interés y mensaje. Finalidad: gestionar el contacto comercial y la relación de patrocinio.',
      ],
    },
    {
      num: '04',
      title: 'Contenido audiovisual',
      paragraphs: [
        'Cuando habilitemos la carga de contenido audiovisual (cortometrajes y materiales relacionados), al subirlos el creador declara y garantiza que es titular de los derechos de autor de la obra o cuenta con autorización para utilizarla, y autoriza su exhibición y difusión en el marco del festival.',
        'Si en el contenido aparecen personas identificables, el creador se compromete a contar con la autorización de uso de imagen y voz de dichas personas. El tratamiento de imagen y voz se considera dato sensible y requiere autorización expresa.',
        'Si el contenido involucra a menores de edad, su tratamiento se realizará atendiendo el interés superior del menor y solo con autorización de sus representantes legales, conforme a la ley.',
      ],
    },
    {
      num: '05',
      title: 'Encargados y transferencia internacional',
      paragraphs: [
        'Tus datos se almacenan en la plataforma Airtable, cuyos servidores están ubicados en los Estados Unidos. Airtable actúa como Encargado del Tratamiento por cuenta nuestra.',
        'Esto implica una transferencia internacional de tus datos, la cual autorizas al aceptar esta Política. Adoptamos medidas razonables para que dicho encargado proteja la información conforme a estándares adecuados.',
      ],
    },
    {
      num: '06',
      title: 'Derechos del Titular',
      paragraphs: ['Como titular de los datos, tienes derecho a:'],
      bullets: [
        'Conocer, actualizar y rectificar tus datos personales.',
        'Solicitar prueba de la autorización otorgada.',
        'Ser informado sobre el uso que se ha dado a tus datos.',
        'Presentar quejas ante la Superintendencia de Industria y Comercio (SIC) por infracciones a la ley.',
        'Revocar la autorización y/o solicitar la supresión de tus datos, cuando no exista un deber legal o contractual de conservarlos.',
        'Acceder de forma gratuita a tus datos personales.',
      ],
    },
    {
      num: '07',
      title: 'Procedimiento para consultas y reclamos (PQR)',
      paragraphs: [
        'Puedes ejercer tus derechos escribiendo a g.rincon@colmenia.co, indicando tu nombre, el motivo de tu solicitud y los datos de contacto.',
        'Las consultas serán atendidas en un término máximo de diez (10) días hábiles. Los reclamos serán atendidos en un término máximo de quince (15) días hábiles, prorrogables conforme a la ley cuando sea necesario.',
      ],
    },
    {
      num: '08',
      title: 'Seguridad de la información',
      paragraphs: [
        'Adoptamos medidas técnicas, humanas y administrativas razonables para proteger tus datos contra acceso no autorizado, pérdida, alteración o uso indebido, dentro de las limitaciones propias de los servicios tecnológicos utilizados.',
      ],
    },
    {
      num: '09',
      title: 'Cookies',
      paragraphs: [
        'Este sitio utiliza únicamente cookies estrictamente necesarias para su funcionamiento. No utilizamos cookies de analítica ni de seguimiento de terceros con fines publicitarios.',
      ],
    },
    {
      num: '10',
      title: 'Vigencia',
      paragraphs: [
        'Esta Política entra en vigencia el 8 de junio de 2026. Las bases de datos en las que se almacena tu información permanecerán vigentes mientras se mantengan las finalidades del tratamiento o hasta que solicites la supresión de tus datos.',
        'Cualquier cambio sustancial en esta Política será comunicado a través de este sitio web.',
      ],
    },
  ] as LegalSection[],
};
```

- [ ] **Step 2: Verify it type-checks**

Run: `npx tsc --noEmit`
Expected: no errors related to `content/legal.ts`.

- [ ] **Step 3: Commit**

```bash
git add content/legal.ts
git commit -m "feat: add structured legal content for data policy"
```

---

## Task 3: Pantalla pública de la política

**Files:**
- Create: `app/politica-de-datos/page.tsx`
- Test: `tests/politica-page.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `tests/politica-page.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import PoliticaDatosPage from '@/app/politica-de-datos/page';

describe('Política de datos page', () => {
  it('renders the title and the responsible party', () => {
    render(<PoliticaDatosPage />);
    expect(
      screen.getByRole('heading', { name: /Política de Tratamiento de Datos Personales/i, level: 1 }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Gabriel Rincón/)).toBeInTheDocument();
  });

  it('renders all ten sections', () => {
    render(<PoliticaDatosPage />);
    expect(screen.getByRole('heading', { name: /Responsable del Tratamiento/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Derechos del Titular/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Vigencia/i })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- tests/politica-page.test.tsx`
Expected: FAIL — module `@/app/politica-de-datos/page` not found.

- [ ] **Step 3: Create `app/politica-de-datos/page.tsx`**

```tsx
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
                <span className="text-[var(--color-hive-cyan)] mr-3">{section.num}</span>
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- tests/politica-page.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add app/politica-de-datos/page.tsx tests/politica-page.test.tsx
git commit -m "feat: add public data policy page"
```

---

## Task 4: Componente ConsentCheckbox

**Files:**
- Create: `components/hive/forms/ConsentCheckbox.tsx`
- Test: `tests/consent-checkbox.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `tests/consent-checkbox.test.tsx`:

```tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ConsentCheckbox } from '@/components/hive/forms/ConsentCheckbox';

describe('ConsentCheckbox', () => {
  it('renders unchecked and links to the policy in a new tab', () => {
    render(<ConsentCheckbox checked={false} onChange={() => {}} />);
    expect(screen.getByRole('checkbox')).not.toBeChecked();
    const link = screen.getByRole('link', { name: /Política de Tratamiento de Datos/i });
    expect(link).toHaveAttribute('href', '/politica-de-datos');
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('calls onChange when toggled', async () => {
    const onChange = vi.fn();
    render(<ConsentCheckbox checked={false} onChange={onChange} />);
    await userEvent.click(screen.getByRole('checkbox'));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('shows an error message when provided', () => {
    render(<ConsentCheckbox checked={false} onChange={() => {}} error="Debes aceptar" />);
    expect(screen.getByText('Debes aceptar')).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- tests/consent-checkbox.test.tsx`
Expected: FAIL — module not found.

- [ ] **Step 3: Create `components/hive/forms/ConsentCheckbox.tsx`**

```tsx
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
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- tests/consent-checkbox.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add components/hive/forms/ConsentCheckbox.tsx tests/consent-checkbox.test.tsx
git commit -m "feat: add reusable ConsentCheckbox component"
```

---

## Task 5: Integrar el consentimiento en los 3 formularios

**Files:**
- Modify: `components/hive/forms/FormAudience.tsx`
- Modify: `components/hive/forms/FormCreator.tsx`
- Modify: `components/hive/forms/FormSponsor.tsx`

No new test (cubierto por validación de Task 1 + render de Task 4; se verifica manualmente en Task 8). Cada form recibe el mismo patrón de 4 cambios.

- [ ] **Step 1: FormAudience — import**

In `components/hive/forms/FormAudience.tsx`, add the import after the `BrutalButton` import:

```tsx
import { ConsentCheckbox } from '@/components/hive/forms/ConsentCheckbox';
```

- [ ] **Step 2: FormAudience — state**

Add the consent state after the `city` state line (`const [city, setCity] = useState('');`):

```tsx
  const [consent, setConsent] = useState(false);
```

- [ ] **Step 3: FormAudience — include consent in the candidate**

Change the `safeParse` call so the parsed object includes `consent`:

```tsx
    const parsed = audienceSchema.safeParse({ role: 'audience' as const, name, email, city: city || undefined, consent });
```

- [ ] **Step 4: FormAudience — render the checkbox before the submit button**

Insert this just before the `<BrutalButton type="submit" ...>` line:

```tsx
      <ConsentCheckbox checked={consent} onChange={setConsent} error={errors.consent} />
```

- [ ] **Step 5: FormCreator — apply the same 4 changes**

In `components/hive/forms/FormCreator.tsx`:

1. Add import after `BrutalButton`:
```tsx
import { ConsentCheckbox } from '@/components/hive/forms/ConsentCheckbox';
```
2. Add state after `const [portfolioUrl, setPortfolioUrl] = useState('');`:
```tsx
  const [consent, setConsent] = useState(false);
```
3. Change the `candidate` object to include `consent`:
```tsx
    const candidate = { role: 'creator' as const, name, email, cityCountry, experienceLevel, tools, portfolioUrl, consent };
```
4. Insert before the `<BrutalButton type="submit" variant="primary" ...>` line:
```tsx
      <ConsentCheckbox checked={consent} onChange={setConsent} error={errors.consent} />
```

- [ ] **Step 6: FormSponsor — apply the same 4 changes**

In `components/hive/forms/FormSponsor.tsx`:

1. Add import after `BrutalButton`:
```tsx
import { ConsentCheckbox } from '@/components/hive/forms/ConsentCheckbox';
```
2. Add state after `const [message, setMessage] = useState('');`:
```tsx
  const [consent, setConsent] = useState(false);
```
3. Change the `safeParse` argument to include `consent`:
```tsx
    const parsed = sponsorSchema.safeParse({
      role: 'sponsor' as const,
      company,
      name,
      email,
      tier,
      message: message || undefined,
      consent,
    });
```
4. Insert before the `<BrutalButton type="submit" variant="ghost" ...>` line:
```tsx
      <ConsentCheckbox checked={consent} onChange={setConsent} error={errors.consent} />
```

- [ ] **Step 7: Type-check**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 8: Commit**

```bash
git add components/hive/forms/FormAudience.tsx components/hive/forms/FormCreator.tsx components/hive/forms/FormSponsor.tsx
git commit -m "feat: wire consent checkbox into registration forms"
```

---

## Task 6: Registrar la autorización en Airtable (route handler)

**Files:**
- Modify: `app/api/register/route.ts`
- Test: `tests/register-consent.test.ts`

- [ ] **Step 1: Write the failing test**

Create `tests/register-consent.test.ts`:

```ts
import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('@/lib/airtable', () => ({
  insertRecord: vi.fn(async () => ({ id: 'rec123', fields: {} })),
}));

import { POST } from '@/app/api/register/route';
import { insertRecord } from '@/lib/airtable';

const mockedInsert = vi.mocked(insertRecord);

function makeReq(body: unknown) {
  return new Request('http://localhost/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

const audienceBody = (consent: unknown) => ({
  role: 'audience',
  name: 'Ana',
  email: 'ana@example.co',
  consent,
});

describe('POST /api/register consent', () => {
  beforeEach(() => {
    mockedInsert.mockClear();
    process.env.AIRTABLE_AUDIENCE_TABLE_ID = 'tblAudience';
  });

  it('rejects when consent is missing', async () => {
    const res = await POST(makeReq({ role: 'audience', name: 'Ana', email: 'ana@example.co' }));
    expect(res.status).toBe(400);
    expect(mockedInsert).not.toHaveBeenCalled();
  });

  it('rejects when consent is false', async () => {
    const res = await POST(makeReq(audienceBody(false)));
    expect(res.status).toBe(400);
    expect(mockedInsert).not.toHaveBeenCalled();
  });

  it('stores Consent and Consent At when consent is true', async () => {
    const res = await POST(makeReq(audienceBody(true)));
    expect(res.status).toBe(200);
    expect(mockedInsert).toHaveBeenCalledTimes(1);
    const [, fields] = mockedInsert.mock.calls[0];
    expect(fields).toMatchObject({ Consent: true });
    expect(typeof (fields as Record<string, unknown>)['Consent At']).toBe('string');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- tests/register-consent.test.ts`
Expected: FAIL — the `Consent`/`Consent At` assertions fail because the map functions don't add those fields yet.

- [ ] **Step 3: Add Consent fields to the three map functions**

In `app/api/register/route.ts`, add these two lines inside the returned object of **each** of `mapCreatorFields`, `mapAudienceFields`, and `mapSponsorFields`, right after the existing `'Submitted At': new Date().toISOString(),` line:

```ts
    Consent: true,
    'Consent At': new Date().toISOString(),
```

For example `mapAudienceFields` becomes:

```ts
function mapAudienceFields(input: Extract<Registration, { role: 'audience' }>) {
  return {
    Name: input.name,
    Email: input.email,
    City: input.city || undefined,
    'Submitted At': new Date().toISOString(),
    Consent: true,
    'Consent At': new Date().toISOString(),
  };
}
```

(`Consent` is hard-coded `true` because the Zod schema guarantees the request only reaches this point when `consent === true`.)

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- tests/register-consent.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add app/api/register/route.ts tests/register-consent.test.ts
git commit -m "feat: persist consent proof to airtable on register"
```

---

## Task 7: Enlace en el footer

**Files:**
- Modify: `components/hive/sections/Footer.tsx`

No test (enlace estático; se verifica en Task 8).

- [ ] **Step 1: Add the Link import**

At the top of `components/hive/sections/Footer.tsx`, add after the existing imports:

```tsx
import Link from 'next/link';
```

- [ ] **Step 2: Add the policy link in the right column**

Inside the right-column `<div className="flex flex-col gap-3 md:items-end">`, add this as the last child, after the `<span>` with `socialHandle`:

```tsx
            <Link
              href="/politica-de-datos"
              className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40 hover:text-white/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-hive-cyan)]"
            >
              Política de Datos
            </Link>
```

- [ ] **Step 3: Type-check**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add components/hive/sections/Footer.tsx
git commit -m "feat: link data policy from footer"
```

---

## Task 8: Verificación final

**Files:** none (verificación).

- [ ] **Step 1: Run the full test suite**

Run: `npm test`
Expected: PASS — all 4 new test files green.

- [ ] **Step 2: Type-check the whole project**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Production build**

Run: `npm run build`
Expected: build succeeds; `/politica-de-datos` appears in the route list.

- [ ] **Step 4: Manual smoke test (dev server)**

Run: `npm run dev`, then in the browser:
- Visit `/politica-de-datos` → the 10 sections render with the brutal styling.
- Open `/audiencia` (and `/creador`, `/patrocinador`) → the consent checkbox appears above the submit button, unchecked.
- Try to submit with the checkbox unchecked → error "Debes aceptar la Política de Tratamiento de Datos" appears, no network request.
- Check the checkbox and submit → success state shows; in Airtable, the new record has `Consent = true` and a `Consent At` timestamp.
- The footer shows the "Política de Datos" link and it navigates to the policy page.

> **Acción manual del responsable (fuera de código, requerida antes de producción):** en las 3 tablas de Airtable (creadores, audiencia, patrocinadores) crear los campos `Consent` (tipo checkbox) y `Consent At` (tipo texto de una línea o fecha). Sin estos campos, Airtable ignorará silenciosamente esos valores y se perderá la prueba de consentimiento.

- [ ] **Step 5: Final commit (if any uncommitted verification artifacts)**

```bash
git status
# If clean, nothing to do. Otherwise commit any leftover config/setup adjustments.
```

---

## Notas de cierre

- **Fuera de alcance (YAGNI):** términos y condiciones del festival, banner de cookies (no hay analítica de terceros), implementación técnica de la carga de video, registro de bases de datos en el RNBD de la SIC (trámite administrativo del responsable).
- **Spec de referencia:** `docs/superpowers/specs/2026-06-08-politica-datos-design.md`.
