# HIVE AI FILM FEST Landing — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a Next.js 16 landing page for HIVE AI FILM FEST that implements the brand variation defined in the spec (pixel + riso aesthetic, VT323 + Tilt Neon + Poppins type system, verde COLMEN + chromatic accents) and captures creator and audience registrations into Airtable.

**Architecture:** Next.js 16 App Router project initialized in the `HIVE AI FILM FEST/` folder root. Tailwind v4 with brand tokens defined in `app/globals.css` via `@theme`. Server-side API route validates form input with Zod and writes to Airtable. Landing composes 4 sections: Hero, Manifesto, dual Forms, Footer. Components live in `components/hive/` with three primitives (`ChromaticText`, `PixelLogo`, `BrutalButton`) feeding the section components.

**Tech Stack:** Next.js 16, React 19, Tailwind v4, Zod v4, Vitest, @testing-library/react, jsdom, Airtable REST API (no SDK — fetch directly).

**Spec reference:** `docs/superpowers/specs/2026-05-12-hive-ai-film-fest-brand-and-landing-design.md`

---

## File Map

Files this plan creates inside `HIVE AI FILM FEST/`:

```
HIVE AI FILM FEST/
├── package.json                          # Task 1
├── tsconfig.json                         # Task 1
├── next.config.ts                        # Task 1
├── postcss.config.mjs                    # Task 1
├── vitest.config.ts                      # Task 2
├── tests/setup.ts                        # Task 2
├── public/
│   ├── logo-m4.png                       # Task 3
│   ├── logo-m2.png                       # Task 3
│   └── og-image.png                      # Task 23
├── app/
│   ├── layout.tsx                        # Task 4 (fonts + metadata)
│   ├── globals.css                       # Task 5 (tokens)
│   ├── page.tsx                          # Task 21 (composition)
│   └── api/register/route.ts             # Task 11
├── content/
│   └── copy.ts                           # Task 17 (centralized copy)
├── lib/
│   ├── utils.ts                          # Task 6 (cn helper)
│   ├── validation.ts                     # Task 8 (Zod)
│   └── airtable.ts                       # Task 10 (REST client)
├── components/hive/
│   ├── ChromaticText.tsx                 # Task 12
│   ├── PixelLogo.tsx                     # Task 13
│   ├── BrutalButton.tsx                  # Task 14
│   ├── Stamp.tsx                         # Task 15 (technical stamps)
│   ├── GlitchDivider.tsx                 # Task 16
│   ├── sections/
│   │   ├── Hero.tsx                      # Task 18
│   │   ├── Manifesto.tsx                 # Task 19
│   │   └── Footer.tsx                    # Task 20
│   └── forms/
│       ├── FormCreator.tsx               # Task 17
│       └── FormAudience.tsx              # Task 17
└── tests/
    ├── lib/validation.test.ts            # Task 8
    ├── lib/airtable.test.ts              # Task 10
    ├── api/register.test.ts              # Task 11
    └── components/                       # Tasks 12-20 (component tests)
```

The COLMEN IA Design System folder (`COLMEN IA Design System (1)/`) stays in place as reference but is not imported.

---

## Task 1: Initialize Next.js project

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `postcss.config.mjs`
- Create: `.env.local.example`

**Note:** The working directory has `.gitignore` and `docs/` from the spec commit. We initialize Next.js by hand (not `create-next-app`) to avoid interactive prompts and to match the structure planned above.

- [ ] **Step 1: Create `package.json`**

```json
{
  "name": "hive-ai-film-fest",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "next": "16.2.6",
    "react": "19.2.4",
    "react-dom": "19.2.4",
    "clsx": "^2.1.1",
    "tailwind-merge": "^3.6.0",
    "zod": "^4.4.3"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4",
    "@testing-library/jest-dom": "^6.9.1",
    "@testing-library/react": "^16.3.2",
    "@testing-library/user-event": "^14.5.2",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "@vitejs/plugin-react": "^6.0.1",
    "jsdom": "^29.1.1",
    "tailwindcss": "^4",
    "typescript": "^5",
    "vitest": "^3.0.0"
  }
}
```

- [ ] **Step 2: Create `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 3: Create `next.config.ts`**

```ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
};

export default nextConfig;
```

- [ ] **Step 4: Create `postcss.config.mjs`**

```js
const config = {
  plugins: { '@tailwindcss/postcss': {} },
};
export default config;
```

- [ ] **Step 5: Create `.env.local.example`**

```
# Airtable — values come from https://airtable.com/create/tokens and the base/table IDs you create in Task 9
AIRTABLE_API_KEY=
AIRTABLE_BASE_ID=
AIRTABLE_CREATORS_TABLE_ID=
AIRTABLE_AUDIENCE_TABLE_ID=
```

- [ ] **Step 6: Install deps**

Run from `HIVE AI FILM FEST/`:
```bash
npm install
```
Expected: `package-lock.json` is created; no peer-dep errors.

- [ ] **Step 7: Commit**

```bash
git add "HIVE AI FILM FEST/package.json" "HIVE AI FILM FEST/package-lock.json" "HIVE AI FILM FEST/tsconfig.json" "HIVE AI FILM FEST/next.config.ts" "HIVE AI FILM FEST/postcss.config.mjs" "HIVE AI FILM FEST/.env.local.example"
git commit -m "chore(hive): init next.js 16 + tailwind v4 + vitest scaffolding"
```

---

## Task 2: Configure Vitest

**Files:**
- Create: `vitest.config.ts`
- Create: `tests/setup.ts`

- [ ] **Step 1: Create `vitest.config.ts`**

```ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/**/*.test.{ts,tsx}'],
  },
  resolve: {
    alias: { '@': path.resolve(__dirname, '.') },
  },
});
```

- [ ] **Step 2: Create `tests/setup.ts`**

```ts
import '@testing-library/jest-dom/vitest';
```

- [ ] **Step 3: Add a smoke test to verify the runner works**

Create `tests/smoke.test.ts`:
```ts
import { describe, it, expect } from 'vitest';

describe('vitest setup', () => {
  it('runs', () => {
    expect(1 + 1).toBe(2);
  });
});
```

- [ ] **Step 4: Run the smoke test**

```bash
npm test
```
Expected: 1 test passes, exit code 0.

- [ ] **Step 5: Commit**

```bash
git add "HIVE AI FILM FEST/vitest.config.ts" "HIVE AI FILM FEST/tests/"
git commit -m "test(hive): configure vitest + jsdom + testing-library"
```

---

## Task 3: Copy logo assets to public/

**Files:**
- Create: `public/logo-m4.png`
- Create: `public/logo-m2.png`

- [ ] **Step 1: Copy the two logo finalists from the brainstorm folder**

Source files live in `.superpowers/brainstorm/<session-id>/content/`. Use whichever session contains the files; both sessions have them.

```bash
mkdir -p "HIVE AI FILM FEST/public"
cp "HIVE AI FILM FEST/.superpowers/brainstorm/1674-1778621862/content/hive-motion-M4.png" "HIVE AI FILM FEST/public/logo-m4.png"
cp "HIVE AI FILM FEST/.superpowers/brainstorm/1674-1778621862/content/hive-motion-M2.png" "HIVE AI FILM FEST/public/logo-m2.png"
```

- [ ] **Step 2: Verify the files copied (non-empty)**

```bash
ls -la "HIVE AI FILM FEST/public/"
```
Expected: both files present, > 100 KB each.

- [ ] **Step 3: Commit**

```bash
git add "HIVE AI FILM FEST/public/logo-m4.png" "HIVE AI FILM FEST/public/logo-m2.png"
git commit -m "feat(hive): add logo finalists M4 + M2 to public assets"
```

---

## Task 4: Root layout with fonts + base metadata

**Files:**
- Create: `app/layout.tsx`

- [ ] **Step 1: Create `app/layout.tsx`**

```tsx
import type { Metadata } from 'next';
import { VT323, Tilt_Neon, Poppins } from 'next/font/google';
import './globals.css';

const vt323 = VT323({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-vt323',
  display: 'swap',
});

const tiltNeon = Tilt_Neon({
  subsets: ['latin'],
  variable: '--font-tilt-neon',
  display: 'swap',
});

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'HIVE AI FILM FEST',
  description: 'Cine de autor en la era de la IA. Festival colombiano de cortometrajes generados con inteligencia artificial.',
  openGraph: {
    title: 'HIVE AI FILM FEST',
    description: 'Cine de autor en la era de la IA.',
    type: 'website',
    locale: 'es_CO',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${vt323.variable} ${tiltNeon.variable} ${poppins.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add "HIVE AI FILM FEST/app/layout.tsx"
git commit -m "feat(hive): root layout with VT323 + Tilt Neon + Poppins fonts"
```

---

## Task 5: Brand tokens in globals.css

**Files:**
- Create: `app/globals.css`

- [ ] **Step 1: Create `app/globals.css`**

```css
@import "tailwindcss";

@theme {
  /* HIVE colors */
  --color-hive-green: #12f280;
  --color-hive-magenta: #ff0080;
  --color-hive-cyan: #00e5cf;
  --color-hive-yellow: #ffd400;
  --color-hive-black: #050505;
  --color-hive-white: #ffffff;
  --color-hive-dark-green: #09562c;

  /* Semantic roles */
  --color-bg-base: var(--color-hive-black);
  --color-fg-hero: var(--color-hive-green);
  --color-fg-on-dark: var(--color-hive-white);
  --color-accent-1: var(--color-hive-magenta);
  --color-accent-2: var(--color-hive-cyan);

  /* Fonts */
  --font-display: var(--font-vt323), monospace;
  --font-subtitle: var(--font-tilt-neon), sans-serif;
  --font-body: var(--font-poppins), system-ui, sans-serif;

  /* Type scale — display (VT323 reads small, so scale up) */
  --text-display: clamp(64px, 14vw, 144px);
  --text-display--line-height: 0.92;
  --text-display--letter-spacing: 0.02em;

  --text-h1: clamp(48px, 9vw, 96px);
  --text-h1--line-height: 0.95;
  --text-h1--letter-spacing: 0.02em;

  --text-h2: clamp(32px, 5vw, 56px);
  --text-h2--line-height: 1;
  --text-h2--letter-spacing: 0.02em;

  --text-subtitle: 20px;
  --text-subtitle--line-height: 1.3;

  --text-body: 16px;
  --text-body--line-height: 1.65;

  --text-mono-sm: 11px;
  --text-mono-sm--line-height: 1.5;
  --text-mono-sm--letter-spacing: 0.25em;

  /* Spacing presets */
  --container-container: 1280px;
}

@layer base {
  html { background: var(--color-hive-black); }

  body {
    font-family: var(--font-body);
    font-size: var(--text-body);
    line-height: 1.65;
    color: var(--color-hive-white);
    background: var(--color-hive-black);
    -webkit-font-smoothing: antialiased;
  }

  h1, h2 { font-family: var(--font-display); text-transform: uppercase; }
  h3 { font-family: var(--font-subtitle); color: var(--color-hive-green); }
  p { font-family: var(--font-body); }
}
```

- [ ] **Step 2: Commit**

```bash
git add "HIVE AI FILM FEST/app/globals.css"
git commit -m "feat(hive): brand tokens in tailwind v4 @theme — verde hero + chromatic"
```

---

## Task 6: cn() utility helper

**Files:**
- Create: `lib/utils.ts`
- Create: `tests/lib/utils.test.ts`

- [ ] **Step 1: Write the failing test**

Create `tests/lib/utils.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { cn } from '@/lib/utils';

describe('cn', () => {
  it('joins truthy classnames', () => {
    expect(cn('a', 'b')).toBe('a b');
  });

  it('drops falsy values', () => {
    expect(cn('a', false, undefined, null, 'b')).toBe('a b');
  });

  it('merges conflicting tailwind classes (last wins)', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4');
  });
});
```

- [ ] **Step 2: Run test (expect FAIL)**

```bash
npm test -- utils.test
```
Expected: FAIL with "Cannot find module '@/lib/utils'".

- [ ] **Step 3: Implement**

Create `lib/utils.ts`:
```ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

- [ ] **Step 4: Run test (expect PASS)**

```bash
npm test -- utils.test
```
Expected: all 3 tests pass.

- [ ] **Step 5: Commit**

```bash
git add "HIVE AI FILM FEST/lib/utils.ts" "HIVE AI FILM FEST/tests/lib/utils.test.ts"
git commit -m "feat(hive): cn() helper with clsx + tailwind-merge"
```

---

## Task 7: Verify dev server boots

This task is a checkpoint, not new code. Confirms tasks 1-6 produce a runnable app.

- [ ] **Step 1: Start dev server**

```bash
npm run dev
```
Expected: server starts at http://localhost:3000. Page will 404 because `app/page.tsx` doesn't exist yet — that's fine.

- [ ] **Step 2: Stop the server (Ctrl+C)**

- [ ] **Step 3: Run a build smoke test**

```bash
npm run build
```
Expected: succeeds. Will warn about missing page; that's OK.

If the build fails on missing `app/page.tsx`, create a temporary placeholder:
```tsx
// app/page.tsx
export default function Page() {
  return <main>HIVE AI FILM FEST — under construction</main>;
}
```
Run `npm run build` again, then delete the placeholder before moving to Task 21 (where the real page is built).

- [ ] **Step 4: No commit (this task is a sanity check)**

---

## Task 8: Form validation schemas (Zod)

**Files:**
- Create: `lib/validation.ts`
- Create: `tests/lib/validation.test.ts`

- [ ] **Step 1: Write the failing test**

Create `tests/lib/validation.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { creatorSchema, audienceSchema } from '@/lib/validation';

describe('creatorSchema', () => {
  const baseValid = {
    role: 'creator' as const,
    name: 'Ana Mendoza',
    email: 'ana@example.com',
    cityCountry: 'Bogotá, Colombia',
    experienceLevel: 'intermediate' as const,
    tools: ['runway', 'midjourney'] as const,
  };

  it('accepts valid input with required fields', () => {
    const result = creatorSchema.safeParse(baseValid);
    expect(result.success).toBe(true);
  });

  it('accepts optional portfolioUrl when valid', () => {
    const result = creatorSchema.safeParse({ ...baseValid, portfolioUrl: 'https://ana.video' });
    expect(result.success).toBe(true);
  });

  it('rejects invalid email', () => {
    const result = creatorSchema.safeParse({ ...baseValid, email: 'not-an-email' });
    expect(result.success).toBe(false);
  });

  it('rejects empty tools array', () => {
    const result = creatorSchema.safeParse({ ...baseValid, tools: [] });
    expect(result.success).toBe(false);
  });

  it('rejects invalid portfolioUrl', () => {
    const result = creatorSchema.safeParse({ ...baseValid, portfolioUrl: 'not-a-url' });
    expect(result.success).toBe(false);
  });

  it('rejects unknown tool value', () => {
    const result = creatorSchema.safeParse({ ...baseValid, tools: ['unknown'] });
    expect(result.success).toBe(false);
  });
});

describe('audienceSchema', () => {
  it('accepts valid input', () => {
    const result = audienceSchema.safeParse({
      role: 'audience',
      name: 'Carlos',
      email: 'carlos@example.com',
    });
    expect(result.success).toBe(true);
  });

  it('accepts optional city', () => {
    const result = audienceSchema.safeParse({
      role: 'audience',
      name: 'Carlos',
      email: 'carlos@example.com',
      city: 'Medellín',
    });
    expect(result.success).toBe(true);
  });

  it('rejects missing email', () => {
    const result = audienceSchema.safeParse({ role: 'audience', name: 'Carlos' });
    expect(result.success).toBe(false);
  });
});
```

- [ ] **Step 2: Run test (expect FAIL)**

```bash
npm test -- validation.test
```
Expected: fails with "Cannot find module '@/lib/validation'".

- [ ] **Step 3: Implement**

Create `lib/validation.ts`:
```ts
import { z } from 'zod';

const TOOL_VALUES = ['sora', 'runway', 'veo', 'midjourney', 'stable-diffusion', 'kling', 'pika', 'other'] as const;

export const creatorSchema = z.object({
  role: z.literal('creator'),
  name: z.string().trim().min(1, 'Nombre requerido').max(120),
  email: z.string().email('Email inválido').max(200),
  cityCountry: z.string().trim().min(1, 'Ciudad/País requerido').max(120),
  experienceLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  tools: z.array(z.enum(TOOL_VALUES)).min(1, 'Selecciona al menos una herramienta'),
  portfolioUrl: z.string().url('URL inválida').max(300).optional().or(z.literal('')),
  howDidYouHear: z.string().max(300).optional(),
});

export const audienceSchema = z.object({
  role: z.literal('audience'),
  name: z.string().trim().min(1, 'Nombre requerido').max(120),
  email: z.string().email('Email inválido').max(200),
  city: z.string().max(120).optional(),
});

export const registrationSchema = z.discriminatedUnion('role', [creatorSchema, audienceSchema]);

export type CreatorRegistration = z.infer<typeof creatorSchema>;
export type AudienceRegistration = z.infer<typeof audienceSchema>;
export type Registration = z.infer<typeof registrationSchema>;
```

- [ ] **Step 4: Run test (expect PASS)**

```bash
npm test -- validation.test
```
Expected: all 9 tests pass.

- [ ] **Step 5: Commit**

```bash
git add "HIVE AI FILM FEST/lib/validation.ts" "HIVE AI FILM FEST/tests/lib/validation.test.ts"
git commit -m "feat(hive): zod schemas for creator + audience registrations"
```

---

## Task 9: Provision Airtable base + tables

This is a **runtime operation** done once. The implementer needs Airtable access. Two paths:

**Path A — via Claude Code Airtable MCP** (preferred, if running this plan with Claude):
1. List user's bases: `mcp__claude_ai_Airtable__list_bases`.
2. Pick the workspace where COLMEN IA's other bases live; create a new base named `HIVE Festival` using `mcp__claude_ai_Airtable__create_base`. Schema:

   **Table `Creators`:**
   - `Name` (Single line text) — primary
   - `Email` (Email)
   - `City / Country` (Single line text)
   - `Experience Level` (Single select: `beginner`, `intermediate`, `advanced`)
   - `Tools` (Multiple select: `sora`, `runway`, `veo`, `midjourney`, `stable-diffusion`, `kling`, `pika`, `other`)
   - `Portfolio URL` (URL)
   - `How Did You Hear` (Long text)
   - `Submitted At` (Date with time)

   **Table `Audience`:**
   - `Name` (Single line text) — primary
   - `Email` (Email)
   - `City` (Single line text)
   - `Submitted At` (Date with time)

**Path B — manual** (Airtable UI): create the same base + tables + fields by hand.

- [ ] **Step 1: Create the base + tables using one of the paths above**

- [ ] **Step 2: Collect IDs**

From Airtable's API docs page for the base (`https://airtable.com/<baseId>/api/docs`) copy:
- `AIRTABLE_BASE_ID` — starts with `app...`
- `AIRTABLE_CREATORS_TABLE_ID` — starts with `tbl...`
- `AIRTABLE_AUDIENCE_TABLE_ID` — starts with `tbl...`

- [ ] **Step 3: Create a Personal Access Token (PAT)**

Go to https://airtable.com/create/tokens → New token. Scopes: `data.records:read`, `data.records:write`. Access: the new HIVE Festival base only. Copy the token value once — Airtable shows it only at creation.

- [ ] **Step 4: Save credentials**

Create `.env.local` in `HIVE AI FILM FEST/` (do NOT commit):
```
AIRTABLE_API_KEY=pat...
AIRTABLE_BASE_ID=app...
AIRTABLE_CREATORS_TABLE_ID=tbl...
AIRTABLE_AUDIENCE_TABLE_ID=tbl...
```

Verify `.env.local` is git-ignored by the existing `.env*.local` pattern in `HIVE AI FILM FEST/.gitignore`.

- [ ] **Step 5: No commit (credentials never get committed)**

---

## Task 10: Airtable REST client

**Files:**
- Create: `lib/airtable.ts`
- Create: `tests/lib/airtable.test.ts`

We use direct `fetch` against Airtable's REST API instead of the SDK — keeps deps lean and easy to mock.

- [ ] **Step 1: Write the failing test**

Create `tests/lib/airtable.test.ts`:
```ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { insertRecord } from '@/lib/airtable';

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn());
  process.env.AIRTABLE_API_KEY = 'pat-test';
  process.env.AIRTABLE_BASE_ID = 'app-test';
});

describe('insertRecord', () => {
  it('POSTs to Airtable with auth header and JSON body', async () => {
    (fetch as any).mockResolvedValue(
      new Response(JSON.stringify({ id: 'rec123', fields: {} }), { status: 200 }),
    );

    await insertRecord('tbl-test', { Name: 'Ana', Email: 'ana@example.com' });

    expect(fetch).toHaveBeenCalledOnce();
    const [url, init] = (fetch as any).mock.calls[0];
    expect(url).toBe('https://api.airtable.com/v0/app-test/tbl-test');
    expect(init.method).toBe('POST');
    expect(init.headers['Authorization']).toBe('Bearer pat-test');
    expect(init.headers['Content-Type']).toBe('application/json');
    expect(JSON.parse(init.body)).toEqual({
      fields: { Name: 'Ana', Email: 'ana@example.com' },
    });
  });

  it('returns the created record id on success', async () => {
    (fetch as any).mockResolvedValue(
      new Response(JSON.stringify({ id: 'rec456', fields: {} }), { status: 200 }),
    );
    const result = await insertRecord('tbl-test', { Name: 'Ana' });
    expect(result.id).toBe('rec456');
  });

  it('throws when Airtable returns non-2xx', async () => {
    (fetch as any).mockResolvedValue(
      new Response(JSON.stringify({ error: 'INVALID' }), { status: 422 }),
    );
    await expect(insertRecord('tbl-test', { Name: 'Ana' })).rejects.toThrow(/422/);
  });
});
```

- [ ] **Step 2: Run test (expect FAIL)**

```bash
npm test -- airtable.test
```
Expected: fails with "Cannot find module '@/lib/airtable'".

- [ ] **Step 3: Implement**

Create `lib/airtable.ts`:
```ts
const AIRTABLE_API_URL = 'https://api.airtable.com/v0';

export type AirtableRecord = { id: string; fields: Record<string, unknown> };

export async function insertRecord(
  tableId: string,
  fields: Record<string, unknown>,
): Promise<AirtableRecord> {
  const apiKey = process.env.AIRTABLE_API_KEY;
  const baseId = process.env.AIRTABLE_BASE_ID;

  if (!apiKey || !baseId) {
    throw new Error('Missing AIRTABLE_API_KEY or AIRTABLE_BASE_ID');
  }

  const res = await fetch(`${AIRTABLE_API_URL}/${baseId}/${tableId}`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ fields }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Airtable ${res.status}: ${text}`);
  }

  return (await res.json()) as AirtableRecord;
}
```

- [ ] **Step 4: Run test (expect PASS)**

```bash
npm test -- airtable.test
```
Expected: all 3 tests pass.

- [ ] **Step 5: Commit**

```bash
git add "HIVE AI FILM FEST/lib/airtable.ts" "HIVE AI FILM FEST/tests/lib/airtable.test.ts"
git commit -m "feat(hive): airtable rest client (insertRecord) with auth + error handling"
```

---

## Task 11: API route `POST /api/register`

**Files:**
- Create: `app/api/register/route.ts`
- Create: `tests/api/register.test.ts`

- [ ] **Step 1: Write the failing test**

Create `tests/api/register.test.ts`:
```ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { POST } from '@/app/api/register/route';

vi.mock('@/lib/airtable', () => ({
  insertRecord: vi.fn(async () => ({ id: 'rec-mock', fields: {} })),
}));

import * as airtable from '@/lib/airtable';

function makeRequest(body: unknown) {
  return new Request('http://localhost/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

beforeEach(() => {
  vi.clearAllMocks();
  process.env.AIRTABLE_CREATORS_TABLE_ID = 'tbl-creators';
  process.env.AIRTABLE_AUDIENCE_TABLE_ID = 'tbl-audience';
});

describe('POST /api/register', () => {
  it('inserts creator into Creators table', async () => {
    const req = makeRequest({
      role: 'creator',
      name: 'Ana',
      email: 'ana@example.com',
      cityCountry: 'Bogotá, CO',
      experienceLevel: 'beginner',
      tools: ['runway'],
    });
    const res = await POST(req);
    expect(res.status).toBe(200);
    expect(airtable.insertRecord).toHaveBeenCalledWith(
      'tbl-creators',
      expect.objectContaining({ Name: 'Ana', Email: 'ana@example.com' }),
    );
  });

  it('inserts audience into Audience table', async () => {
    const req = makeRequest({
      role: 'audience',
      name: 'Carlos',
      email: 'carlos@example.com',
    });
    const res = await POST(req);
    expect(res.status).toBe(200);
    expect(airtable.insertRecord).toHaveBeenCalledWith(
      'tbl-audience',
      expect.objectContaining({ Name: 'Carlos' }),
    );
  });

  it('returns 400 for invalid body', async () => {
    const req = makeRequest({ role: 'creator', email: 'not-an-email' });
    const res = await POST(req);
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(json.errors).toBeDefined();
  });

  it('returns 500 if Airtable fails', async () => {
    (airtable.insertRecord as any).mockRejectedValueOnce(new Error('Airtable 500'));
    const req = makeRequest({
      role: 'audience',
      name: 'Carlos',
      email: 'carlos@example.com',
    });
    const res = await POST(req);
    expect(res.status).toBe(500);
  });
});
```

- [ ] **Step 2: Run test (expect FAIL)**

```bash
npm test -- register.test
```
Expected: fails with "Cannot find module '@/app/api/register/route'".

- [ ] **Step 3: Implement**

Create `app/api/register/route.ts`:
```ts
import { NextResponse } from 'next/server';
import { registrationSchema, type Registration } from '@/lib/validation';
import { insertRecord } from '@/lib/airtable';

function mapCreatorFields(input: Extract<Registration, { role: 'creator' }>) {
  return {
    Name: input.name,
    Email: input.email,
    'City / Country': input.cityCountry,
    'Experience Level': input.experienceLevel,
    Tools: input.tools,
    'Portfolio URL': input.portfolioUrl || undefined,
    'How Did You Hear': input.howDidYouHear || undefined,
    'Submitted At': new Date().toISOString(),
  };
}

function mapAudienceFields(input: Extract<Registration, { role: 'audience' }>) {
  return {
    Name: input.name,
    Email: input.email,
    City: input.city || undefined,
    'Submitted At': new Date().toISOString(),
  };
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, errors: ['invalid json'] }, { status: 400 });
  }

  const parsed = registrationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, errors: parsed.error.issues }, { status: 400 });
  }

  try {
    if (parsed.data.role === 'creator') {
      const tableId = process.env.AIRTABLE_CREATORS_TABLE_ID!;
      const record = await insertRecord(tableId, mapCreatorFields(parsed.data));
      return NextResponse.json({ ok: true, id: record.id });
    } else {
      const tableId = process.env.AIRTABLE_AUDIENCE_TABLE_ID!;
      const record = await insertRecord(tableId, mapAudienceFields(parsed.data));
      return NextResponse.json({ ok: true, id: record.id });
    }
  } catch (err) {
    console.error('register error', err);
    return NextResponse.json({ ok: false, errors: ['server error'] }, { status: 500 });
  }
}
```

- [ ] **Step 4: Run test (expect PASS)**

```bash
npm test -- register.test
```
Expected: all 4 tests pass.

- [ ] **Step 5: Commit**

```bash
git add "HIVE AI FILM FEST/app/api/register/route.ts" "HIVE AI FILM FEST/tests/api/register.test.ts"
git commit -m "feat(hive): POST /api/register with zod validation + airtable insert"
```

---

## Task 12: `ChromaticText` primitive

A reusable text component that renders verde COLMEN with magenta+cyan offset shadows.

**Files:**
- Create: `components/hive/ChromaticText.tsx`
- Create: `tests/components/ChromaticText.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `tests/components/ChromaticText.test.tsx`:
```tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ChromaticText } from '@/components/hive/ChromaticText';

describe('ChromaticText', () => {
  it('renders children inside the requested heading tag', () => {
    render(<ChromaticText as="h1">HIVE</ChromaticText>);
    const el = screen.getByText('HIVE');
    expect(el.tagName).toBe('H1');
  });

  it('defaults to h2 when no `as` provided', () => {
    render(<ChromaticText>HIVE</ChromaticText>);
    expect(screen.getByText('HIVE').tagName).toBe('H2');
  });

  it('applies chromatic style via inline style + class', () => {
    render(<ChromaticText as="h1">HIVE</ChromaticText>);
    const el = screen.getByText('HIVE');
    expect(el.className).toContain('font-display');
    expect(el.getAttribute('style') || '').toMatch(/text-shadow/);
  });

  it('allows extra classes via className', () => {
    render(<ChromaticText as="h2" className="text-4xl">HIVE</ChromaticText>);
    expect(screen.getByText('HIVE').className).toContain('text-4xl');
  });
});
```

- [ ] **Step 2: Run test (expect FAIL)**

```bash
npm test -- ChromaticText
```
Expected: module not found.

- [ ] **Step 3: Implement**

Create `components/hive/ChromaticText.tsx`:
```tsx
import { cn } from '@/lib/utils';
import type { ElementType, ReactNode } from 'react';

type Props = {
  as?: 'h1' | 'h2' | 'h3' | 'span' | 'div';
  children: ReactNode;
  className?: string;
  /** Disable the chromatic shift (use for static contexts) */
  flat?: boolean;
};

export function ChromaticText({ as: As = 'h2', children, className, flat = false }: Props) {
  const Tag = As as ElementType;
  const style = flat
    ? undefined
    : { textShadow: '2px 0 0 var(--color-hive-magenta), -2px 0 0 var(--color-hive-cyan)' };
  return (
    <Tag
      className={cn('font-display uppercase text-[var(--color-hive-green)]', className)}
      style={style}
    >
      {children}
    </Tag>
  );
}
```

- [ ] **Step 4: Run test (expect PASS)**

```bash
npm test -- ChromaticText
```
Expected: all 4 tests pass.

- [ ] **Step 5: Commit**

```bash
git add "HIVE AI FILM FEST/components/hive/ChromaticText.tsx" "HIVE AI FILM FEST/tests/components/ChromaticText.test.tsx"
git commit -m "feat(hive): ChromaticText primitive with verde + magenta/cyan shift"
```

---

## Task 13: `PixelLogo` component

Renders the M4 logo with a subtle CSS animation (gentle ondeo).

**Files:**
- Create: `components/hive/PixelLogo.tsx`
- Create: `tests/components/PixelLogo.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `tests/components/PixelLogo.test.tsx`:
```tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PixelLogo } from '@/components/hive/PixelLogo';

describe('PixelLogo', () => {
  it('renders an img with the M4 source by default', () => {
    render(<PixelLogo alt="HIVE logo" />);
    const img = screen.getByRole('img', { name: 'HIVE logo' });
    expect(img.getAttribute('src')).toContain('logo-m4');
  });

  it('uses M2 when variant="m2"', () => {
    render(<PixelLogo alt="HIVE logo" variant="m2" />);
    expect(screen.getByRole('img').getAttribute('src')).toContain('logo-m2');
  });

  it('applies pixelated image-rendering via class', () => {
    render(<PixelLogo alt="HIVE logo" />);
    const img = screen.getByRole('img');
    expect(img.className).toMatch(/\[image-rendering:pixelated\]/);
  });
});
```

- [ ] **Step 2: Run test (expect FAIL)**

```bash
npm test -- PixelLogo
```

- [ ] **Step 3: Implement**

Create `components/hive/PixelLogo.tsx`:
```tsx
import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  alt: string;
  variant?: 'm4' | 'm2';
  size?: number;
  animated?: boolean;
  className?: string;
};

export function PixelLogo({ alt, variant = 'm4', size = 320, animated = true, className }: Props) {
  const src = variant === 'm4' ? '/logo-m4.png' : '/logo-m2.png';
  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      priority
      className={cn(
        '[image-rendering:pixelated]',
        animated && 'animate-[hive-ondeo_5s_ease-in-out_infinite]',
        className,
      )}
    />
  );
}
```

- [ ] **Step 4: Add the keyframe to `globals.css`**

Append to `app/globals.css` (inside or after `@layer base`):
```css
@keyframes hive-ondeo {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50%      { transform: translateY(-6px) rotate(-1.2deg); }
}
```

- [ ] **Step 5: Run test (expect PASS)**

```bash
npm test -- PixelLogo
```

- [ ] **Step 6: Commit**

```bash
git add "HIVE AI FILM FEST/components/hive/PixelLogo.tsx" "HIVE AI FILM FEST/tests/components/PixelLogo.test.tsx" "HIVE AI FILM FEST/app/globals.css"
git commit -m "feat(hive): PixelLogo with M4/M2 variants + ondeo animation"
```

---

## Task 14: `BrutalButton` component

Adapted from COLMEN web; uses HIVE tokens.

**Files:**
- Create: `components/hive/BrutalButton.tsx`
- Create: `tests/components/BrutalButton.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `tests/components/BrutalButton.test.tsx`:
```tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrutalButton } from '@/components/hive/BrutalButton';

describe('BrutalButton', () => {
  it('renders a button when no href is provided', () => {
    render(<BrutalButton variant="primary" onClick={() => {}}>Inscribirme</BrutalButton>);
    expect(screen.getByRole('button', { name: 'Inscribirme' })).toBeInTheDocument();
  });

  it('renders an anchor when href is provided', () => {
    render(<BrutalButton variant="primary" href="#creators">Soy creador</BrutalButton>);
    const a = screen.getByRole('link', { name: 'Soy creador' });
    expect(a.getAttribute('href')).toBe('#creators');
  });

  it('fires onClick', async () => {
    const onClick = vi.fn();
    render(<BrutalButton variant="ghost" onClick={onClick}>Sumar</BrutalButton>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('applies primary vs ghost styles', () => {
    const { rerender } = render(<BrutalButton variant="primary">A</BrutalButton>);
    const primary = screen.getByText('A').className;
    rerender(<BrutalButton variant="ghost">A</BrutalButton>);
    const ghost = screen.getByText('A').className;
    expect(primary).not.toBe(ghost);
  });
});
```

- [ ] **Step 2: Run test (expect FAIL)**

```bash
npm test -- BrutalButton
```

- [ ] **Step 3: Implement**

Create `components/hive/BrutalButton.tsx`:
```tsx
'use client';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Props = {
  variant: 'primary' | 'ghost';
  href?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  className?: string;
  children: ReactNode;
  disabled?: boolean;
};

export function BrutalButton({ variant, href, type = 'button', onClick, className, children, disabled }: Props) {
  const styles = cn(
    'inline-flex items-center justify-center font-mono uppercase font-semibold text-[11px] tracking-[0.25em] px-7 py-4 transition-all duration-150 cursor-pointer',
    variant === 'primary' && 'bg-[var(--color-hive-green)] text-[var(--color-hive-black)] border-2 border-[var(--color-hive-green)] hover:scale-[1.02]',
    variant === 'ghost' && 'bg-transparent text-[var(--color-hive-green)] border-2 border-[var(--color-hive-green)] hover:bg-[var(--color-hive-green)] hover:text-[var(--color-hive-black)]',
    disabled && 'opacity-50 pointer-events-none',
    className,
  );
  if (href) return <Link href={href} className={styles}>{children}</Link>;
  return <button type={type} onClick={onClick} disabled={disabled} className={styles}>{children}</button>;
}
```

- [ ] **Step 4: Run test (expect PASS)**

```bash
npm test -- BrutalButton
```

- [ ] **Step 5: Commit**

```bash
git add "HIVE AI FILM FEST/components/hive/BrutalButton.tsx" "HIVE AI FILM FEST/tests/components/BrutalButton.test.tsx"
git commit -m "feat(hive): BrutalButton (primary + ghost variants) using HIVE tokens"
```

---

## Task 15: `Stamp` component (technical labels)

Small mono labels like `EDITION 01 / 2026 / COLOMBIA` used in corners and dividers.

**Files:**
- Create: `components/hive/Stamp.tsx`
- Create: `tests/components/Stamp.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `tests/components/Stamp.test.tsx`:
```tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Stamp } from '@/components/hive/Stamp';

describe('Stamp', () => {
  it('renders the label text', () => {
    render(<Stamp>EDITION 01 / 2026 / CO</Stamp>);
    expect(screen.getByText('EDITION 01 / 2026 / CO')).toBeInTheDocument();
  });

  it('uses the display VT323 font by default', () => {
    render(<Stamp>OPEN CALL</Stamp>);
    const el = screen.getByText('OPEN CALL');
    expect(el.className).toMatch(/font-display/);
  });
});
```

- [ ] **Step 2: Run test (expect FAIL)**

```bash
npm test -- Stamp
```

- [ ] **Step 3: Implement**

Create `components/hive/Stamp.tsx`:
```tsx
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function Stamp({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-block font-display uppercase text-[11px] tracking-[0.3em] text-[var(--color-hive-green)] border border-[var(--color-hive-green)]/40 px-2 py-1',
        className,
      )}
    >
      {children}
    </span>
  );
}
```

- [ ] **Step 4: Run test (expect PASS)**

```bash
npm test -- Stamp
```

- [ ] **Step 5: Commit**

```bash
git add "HIVE AI FILM FEST/components/hive/Stamp.tsx" "HIVE AI FILM FEST/tests/components/Stamp.test.tsx"
git commit -m "feat(hive): Stamp component for technical labels"
```

---

## Task 16: `GlitchDivider` component

Horizontal divider with chromatic offset for section breaks.

**Files:**
- Create: `components/hive/GlitchDivider.tsx`
- Create: `tests/components/GlitchDivider.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `tests/components/GlitchDivider.test.tsx`:
```tsx
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { GlitchDivider } from '@/components/hive/GlitchDivider';

describe('GlitchDivider', () => {
  it('renders an hr-like element with role separator', () => {
    const { container } = render(<GlitchDivider />);
    expect(container.querySelector('[role="separator"]')).not.toBeNull();
  });
});
```

- [ ] **Step 2: Run test (expect FAIL)**

```bash
npm test -- GlitchDivider
```

- [ ] **Step 3: Implement**

Create `components/hive/GlitchDivider.tsx`:
```tsx
import { cn } from '@/lib/utils';

export function GlitchDivider({ className }: { className?: string }) {
  return (
    <div role="separator" aria-hidden className={cn('relative h-[1px] w-full my-12', className)}>
      <span className="absolute inset-x-0 top-0 h-[1px] bg-[var(--color-hive-green)]" />
      <span className="absolute inset-x-0 top-0 h-[1px] bg-[var(--color-hive-magenta)] translate-x-[2px] mix-blend-screen" />
      <span className="absolute inset-x-0 top-0 h-[1px] bg-[var(--color-hive-cyan)] -translate-x-[2px] mix-blend-screen" />
    </div>
  );
}
```

- [ ] **Step 4: Run test (expect PASS)**

```bash
npm test -- GlitchDivider
```

- [ ] **Step 5: Commit**

```bash
git add "HIVE AI FILM FEST/components/hive/GlitchDivider.tsx" "HIVE AI FILM FEST/tests/components/GlitchDivider.test.tsx"
git commit -m "feat(hive): GlitchDivider with chromatic offset lines"
```

---

## Task 17: Centralized copy file

**Files:**
- Create: `content/copy.ts`

All user-facing strings live here. Keeps copy edits in one place and prevents typos across components.

- [ ] **Step 1: Create `content/copy.ts`**

```ts
export const copy = {
  hero: {
    eyebrow: 'EDITION 01 / 2026 / COLOMBIA',
    wordmarkLine1: 'HIVE',
    wordmarkLine2: 'AI FILM FEST',
    tagline: 'Cine de autor en la era de la IA.',
    ctaCreator: 'Soy creador',
    ctaAudience: 'Sumar a la lista',
  },
  manifesto: {
    eyebrow: 'Manifiesto',
    body: [
      'HIVE es el primer festival colombiano dedicado al cortometraje generado con inteligencia artificial. Una curaduría de obras donde la IA es herramienta y el autor sigue siendo humano.',
      'Reunimos cineastas, artistas y experimentadores que están redefiniendo el lenguaje del cine en la era de los modelos generativos.',
    ],
    anchor: 'Hecho por máquinas. Dirigido por humanos.',
  },
  forms: {
    creator: {
      eyebrow: 'Soy creador IA',
      bullets: ['Acceso al open call', 'Curaduría profesional', 'Premios y exhibición'],
      submit: 'Inscribirme',
      success: 'Listo. Te avisaremos cuando abra el open call.',
    },
    audience: {
      eyebrow: 'Quiero asistir',
      bullets: ['Invitación a finalistas', 'Programa del festival', 'Eventos y charlas'],
      submit: 'Suscribirme',
      success: 'Listo. Te avisaremos cuando tengamos novedades.',
    },
  },
  footer: {
    byline: 'by COLMEN IA',
    edition: 'Edición 01 · 2026 · Colombia',
    contact: 'hive@colmenia.co',
    socialHandle: '@hiveaifilmfest',
  },
} as const;
```

- [ ] **Step 2: Commit**

```bash
git add "HIVE AI FILM FEST/content/copy.ts"
git commit -m "feat(hive): centralized copy content"
```

---

## Task 18: `Hero` section

**Files:**
- Create: `components/hive/sections/Hero.tsx`
- Create: `tests/components/Hero.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `tests/components/Hero.test.tsx`:
```tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Hero } from '@/components/hive/sections/Hero';

describe('Hero', () => {
  it('renders the wordmark', () => {
    render(<Hero />);
    expect(screen.getByText('HIVE')).toBeInTheDocument();
    expect(screen.getByText('AI FILM FEST')).toBeInTheDocument();
  });

  it('renders the tagline', () => {
    render(<Hero />);
    expect(screen.getByText('Cine de autor en la era de la IA.')).toBeInTheDocument();
  });

  it('renders both CTAs as anchors with valid hrefs', () => {
    render(<Hero />);
    expect(screen.getByRole('link', { name: 'Soy creador' }).getAttribute('href')).toBe('#creator');
    expect(screen.getByRole('link', { name: 'Sumar a la lista' }).getAttribute('href')).toBe('#audience');
  });
});
```

- [ ] **Step 2: Run test (expect FAIL)**

```bash
npm test -- Hero
```

- [ ] **Step 3: Implement**

Create `components/hive/sections/Hero.tsx`:
```tsx
import { ChromaticText } from '@/components/hive/ChromaticText';
import { PixelLogo } from '@/components/hive/PixelLogo';
import { BrutalButton } from '@/components/hive/BrutalButton';
import { Stamp } from '@/components/hive/Stamp';
import { copy } from '@/content/copy';

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center overflow-hidden">
      <div className="absolute top-6 right-6">
        <Stamp>{copy.hero.eyebrow}</Stamp>
      </div>

      <PixelLogo alt="HIVE AI FILM FEST" size={280} />

      <div className="mt-10 space-y-2">
        <ChromaticText as="h1" className="text-[length:var(--text-display)]">
          {copy.hero.wordmarkLine1}
        </ChromaticText>
        <ChromaticText as="h1" className="text-[length:var(--text-display)]">
          {copy.hero.wordmarkLine2}
        </ChromaticText>
      </div>

      <p className="mt-8 font-subtitle text-[length:var(--text-subtitle)] text-white max-w-xl">
        {copy.hero.tagline}
      </p>

      <div className="mt-12 flex flex-wrap gap-4 justify-center">
        <BrutalButton variant="primary" href="#creator">{copy.hero.ctaCreator}</BrutalButton>
        <BrutalButton variant="ghost" href="#audience">{copy.hero.ctaAudience}</BrutalButton>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Run test (expect PASS)**

```bash
npm test -- Hero
```

- [ ] **Step 5: Commit**

```bash
git add "HIVE AI FILM FEST/components/hive/sections/Hero.tsx" "HIVE AI FILM FEST/tests/components/Hero.test.tsx"
git commit -m "feat(hive): Hero section with logo + wordmark + tagline + 2 CTAs"
```

---

## Task 19: `Manifesto` section

**Files:**
- Create: `components/hive/sections/Manifesto.tsx`
- Create: `tests/components/Manifesto.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `tests/components/Manifesto.test.tsx`:
```tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Manifesto } from '@/components/hive/sections/Manifesto';

describe('Manifesto', () => {
  it('renders the eyebrow', () => {
    render(<Manifesto />);
    expect(screen.getByText('Manifiesto')).toBeInTheDocument();
  });

  it('renders the anchor phrase', () => {
    render(<Manifesto />);
    expect(screen.getByText('Hecho por máquinas. Dirigido por humanos.')).toBeInTheDocument();
  });

  it('renders the body paragraphs', () => {
    render(<Manifesto />);
    expect(screen.getByText(/primer festival colombiano/)).toBeInTheDocument();
    expect(screen.getByText(/Reunimos cineastas/)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test (expect FAIL)**

```bash
npm test -- Manifesto
```

- [ ] **Step 3: Implement**

Create `components/hive/sections/Manifesto.tsx`:
```tsx
import { ChromaticText } from '@/components/hive/ChromaticText';
import { GlitchDivider } from '@/components/hive/GlitchDivider';
import { copy } from '@/content/copy';

export function Manifesto() {
  return (
    <section className="px-6 py-24 max-w-3xl mx-auto">
      <h3 className="font-subtitle text-[length:var(--text-subtitle)] text-[var(--color-hive-green)] mb-8">
        {copy.manifesto.eyebrow}
      </h3>
      <div className="space-y-6 text-white/85">
        {copy.manifesto.body.map((p, i) => (
          <p key={i} className="font-body text-[length:var(--text-body)] leading-relaxed">{p}</p>
        ))}
      </div>
      <div className="mt-12">
        <ChromaticText as="h2" className="text-[length:var(--text-h2)]">
          {copy.manifesto.anchor}
        </ChromaticText>
      </div>
      <GlitchDivider />
    </section>
  );
}
```

- [ ] **Step 4: Run test (expect PASS)**

```bash
npm test -- Manifesto
```

- [ ] **Step 5: Commit**

```bash
git add "HIVE AI FILM FEST/components/hive/sections/Manifesto.tsx" "HIVE AI FILM FEST/tests/components/Manifesto.test.tsx"
git commit -m "feat(hive): Manifesto section with eyebrow + body + anchor phrase"
```

---

## Task 20: `Footer` section

**Files:**
- Create: `components/hive/sections/Footer.tsx`
- Create: `tests/components/Footer.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `tests/components/Footer.test.tsx`:
```tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Footer } from '@/components/hive/sections/Footer';

describe('Footer', () => {
  it('renders the COLMEN IA byline', () => {
    render(<Footer />);
    expect(screen.getByText('by COLMEN IA')).toBeInTheDocument();
  });

  it('renders the edition label', () => {
    render(<Footer />);
    expect(screen.getByText('Edición 01 · 2026 · Colombia')).toBeInTheDocument();
  });

  it('renders the contact email as mailto link', () => {
    render(<Footer />);
    const link = screen.getByRole('link', { name: 'hive@colmenia.co' });
    expect(link.getAttribute('href')).toBe('mailto:hive@colmenia.co');
  });
});
```

- [ ] **Step 2: Run test (expect FAIL)**

```bash
npm test -- Footer
```

- [ ] **Step 3: Implement**

Create `components/hive/sections/Footer.tsx`:
```tsx
import { Stamp } from '@/components/hive/Stamp';
import { copy } from '@/content/copy';

export function Footer() {
  return (
    <footer className="px-6 py-16 mt-12 border-t border-white/10">
      <div className="max-w-5xl mx-auto flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/55">{copy.footer.byline}</p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.25em] text-white/40">{copy.footer.edition}</p>
        </div>
        <div className="flex flex-col gap-2 md:items-end">
          <a href={`mailto:${copy.footer.contact}`} className="font-body text-sm text-[var(--color-hive-green)] hover:underline">
            {copy.footer.contact}
          </a>
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/55">{copy.footer.socialHandle}</span>
        </div>
      </div>
      <div className="mt-10 flex justify-center">
        <Stamp>HIVE.AI.FILM.FEST</Stamp>
      </div>
    </footer>
  );
}
```

- [ ] **Step 4: Run test (expect PASS)**

```bash
npm test -- Footer
```

- [ ] **Step 5: Commit**

```bash
git add "HIVE AI FILM FEST/components/hive/sections/Footer.tsx" "HIVE AI FILM FEST/tests/components/Footer.test.tsx"
git commit -m "feat(hive): Footer with COLMEN byline + contact + stamp"
```

---

## Task 21: `FormCreator` component

**Files:**
- Create: `components/hive/forms/FormCreator.tsx`
- Create: `tests/components/FormCreator.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `tests/components/FormCreator.test.tsx`:
```tsx
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FormCreator } from '@/components/hive/forms/FormCreator';

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 200 })));
});

describe('FormCreator', () => {
  it('renders all required fields', () => {
    render(<FormCreator />);
    expect(screen.getByLabelText(/nombre/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/ciudad/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/nivel/i)).toBeInTheDocument();
  });

  it('shows error when submitting empty form', async () => {
    render(<FormCreator />);
    await userEvent.click(screen.getByRole('button', { name: /inscribirme/i }));
    expect(await screen.findByText(/nombre requerido/i)).toBeInTheDocument();
  });

  it('posts valid input to /api/register with role=creator', async () => {
    render(<FormCreator />);
    await userEvent.type(screen.getByLabelText(/nombre/i), 'Ana');
    await userEvent.type(screen.getByLabelText(/email/i), 'ana@example.com');
    await userEvent.type(screen.getByLabelText(/ciudad/i), 'Bogotá, CO');
    await userEvent.selectOptions(screen.getByLabelText(/nivel/i), 'beginner');
    await userEvent.click(screen.getByLabelText(/runway/i));
    await userEvent.click(screen.getByRole('button', { name: /inscribirme/i }));

    expect(fetch).toHaveBeenCalledWith('/api/register', expect.objectContaining({ method: 'POST' }));
    const body = JSON.parse((fetch as any).mock.calls[0][1].body);
    expect(body).toMatchObject({
      role: 'creator',
      name: 'Ana',
      email: 'ana@example.com',
      cityCountry: 'Bogotá, CO',
      experienceLevel: 'beginner',
      tools: ['runway'],
    });
  });

  it('shows success message after submit', async () => {
    render(<FormCreator />);
    await userEvent.type(screen.getByLabelText(/nombre/i), 'Ana');
    await userEvent.type(screen.getByLabelText(/email/i), 'ana@example.com');
    await userEvent.type(screen.getByLabelText(/ciudad/i), 'Bogotá, CO');
    await userEvent.selectOptions(screen.getByLabelText(/nivel/i), 'beginner');
    await userEvent.click(screen.getByLabelText(/runway/i));
    await userEvent.click(screen.getByRole('button', { name: /inscribirme/i }));

    expect(await screen.findByText(/te avisaremos cuando abra el open call/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test (expect FAIL)**

```bash
npm test -- FormCreator
```

- [ ] **Step 3: Implement**

Create `components/hive/forms/FormCreator.tsx`:
```tsx
'use client';
import { useState, useId } from 'react';
import { creatorSchema, type CreatorRegistration } from '@/lib/validation';
import { BrutalButton } from '@/components/hive/BrutalButton';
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
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  function toggleTool(value: CreatorRegistration['tools'][number]) {
    setTools(prev => prev.includes(value) ? prev.filter(t => t !== value) : [...prev, value]);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    const candidate = { role: 'creator' as const, name, email, cityCountry, experienceLevel, tools, portfolioUrl };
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

      <BrutalButton type="submit" variant="primary" disabled={status === 'submitting'}>
        {copy.forms.creator.submit}
      </BrutalButton>
      {status === 'error' && <p className={errCls}>Algo falló. Intenta de nuevo.</p>}
    </form>
  );
}
```

- [ ] **Step 4: Run test (expect PASS)**

```bash
npm test -- FormCreator
```
Expected: all 4 tests pass.

- [ ] **Step 5: Commit**

```bash
git add "HIVE AI FILM FEST/components/hive/forms/FormCreator.tsx" "HIVE AI FILM FEST/tests/components/FormCreator.test.tsx"
git commit -m "feat(hive): FormCreator with zod validation + POST /api/register"
```

---

## Task 22: `FormAudience` component

**Files:**
- Create: `components/hive/forms/FormAudience.tsx`
- Create: `tests/components/FormAudience.test.tsx`

- [ ] **Step 1: Write the failing test**

Create `tests/components/FormAudience.test.tsx`:
```tsx
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FormAudience } from '@/components/hive/forms/FormAudience';

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 200 })));
});

describe('FormAudience', () => {
  it('renders required fields and submit button', () => {
    render(<FormAudience />);
    expect(screen.getByLabelText(/nombre/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /suscribirme/i })).toBeInTheDocument();
  });

  it('shows error when submitting empty form', async () => {
    render(<FormAudience />);
    await userEvent.click(screen.getByRole('button', { name: /suscribirme/i }));
    expect(await screen.findByText(/nombre requerido/i)).toBeInTheDocument();
  });

  it('posts valid input with role=audience', async () => {
    render(<FormAudience />);
    await userEvent.type(screen.getByLabelText(/nombre/i), 'Carlos');
    await userEvent.type(screen.getByLabelText(/email/i), 'carlos@example.com');
    await userEvent.click(screen.getByRole('button', { name: /suscribirme/i }));

    const body = JSON.parse((fetch as any).mock.calls[0][1].body);
    expect(body).toMatchObject({ role: 'audience', name: 'Carlos', email: 'carlos@example.com' });
  });

  it('shows success message after submit', async () => {
    render(<FormAudience />);
    await userEvent.type(screen.getByLabelText(/nombre/i), 'Carlos');
    await userEvent.type(screen.getByLabelText(/email/i), 'carlos@example.com');
    await userEvent.click(screen.getByRole('button', { name: /suscribirme/i }));
    expect(await screen.findByText(/te avisaremos cuando tengamos novedades/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test (expect FAIL)**

```bash
npm test -- FormAudience
```

- [ ] **Step 3: Implement**

Create `components/hive/forms/FormAudience.tsx`:
```tsx
'use client';
import { useState, useId } from 'react';
import { audienceSchema } from '@/lib/validation';
import { BrutalButton } from '@/components/hive/BrutalButton';
import { copy } from '@/content/copy';

export function FormAudience() {
  const nameId = useId();
  const emailId = useId();
  const cityId = useId();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    const parsed = audienceSchema.safeParse({ role: 'audience' as const, name, email, city: city || undefined });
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
    return <p id="audience" className="font-body text-[var(--color-hive-green)]">{copy.forms.audience.success}</p>;
  }

  const inputCls = 'w-full bg-transparent border border-white/15 px-3 py-2 font-body text-sm focus:outline-none focus:border-[var(--color-hive-green)]';
  const labelCls = 'block font-mono text-[11px] uppercase tracking-[0.2em] text-white/55 mb-1';
  const errCls = 'mt-1 text-xs text-[var(--color-hive-magenta)]';

  return (
    <form id="audience" onSubmit={onSubmit} className="space-y-4">
      <h3 className="font-subtitle text-[length:var(--text-subtitle)] text-[var(--color-hive-green)]">{copy.forms.audience.eyebrow}</h3>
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

      <BrutalButton type="submit" variant="ghost" disabled={status === 'submitting'}>
        {copy.forms.audience.submit}
      </BrutalButton>
      {status === 'error' && <p className={errCls}>Algo falló. Intenta de nuevo.</p>}
    </form>
  );
}
```

- [ ] **Step 4: Run test (expect PASS)**

```bash
npm test -- FormAudience
```

- [ ] **Step 5: Commit**

```bash
git add "HIVE AI FILM FEST/components/hive/forms/FormAudience.tsx" "HIVE AI FILM FEST/tests/components/FormAudience.test.tsx"
git commit -m "feat(hive): FormAudience with newsletter-style registration"
```

---

## Task 23: Compose landing in `app/page.tsx`

**Files:**
- Create or replace: `app/page.tsx`

If Task 7 created a placeholder `app/page.tsx`, this task replaces it.

- [ ] **Step 1: Write the page**

```tsx
import { Hero } from '@/components/hive/sections/Hero';
import { Manifesto } from '@/components/hive/sections/Manifesto';
import { Footer } from '@/components/hive/sections/Footer';
import { FormCreator } from '@/components/hive/forms/FormCreator';
import { FormAudience } from '@/components/hive/forms/FormAudience';
import { GlitchDivider } from '@/components/hive/GlitchDivider';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Manifesto />
      <section className="px-6 py-12 max-w-5xl mx-auto grid gap-12 md:grid-cols-2">
        <FormCreator />
        <FormAudience />
      </section>
      <GlitchDivider className="max-w-5xl mx-auto" />
      <Footer />
    </main>
  );
}
```

- [ ] **Step 2: Run the build to ensure everything wires up**

```bash
npm run build
```
Expected: build succeeds with no errors.

- [ ] **Step 3: Commit**

```bash
git add "HIVE AI FILM FEST/app/page.tsx"
git commit -m "feat(hive): compose landing — hero + manifesto + forms + footer"
```

---

## Task 24: OG image + favicon

**Files:**
- Create: `public/og-image.png`
- Create: `public/favicon.ico` (or `app/icon.png`)

The original brutalist key visual `hive-keyvisual-01.png` (in `.superpowers/brainstorm/.../content/`) serves as the OG image; it's not pixel-clean but it's striking, which is what OG previews need.

- [ ] **Step 1: Copy OG image source**

```bash
cp "HIVE AI FILM FEST/.superpowers/brainstorm/1674-1778621862/content/hive-keyvisual-01.png" "HIVE AI FILM FEST/public/og-image.png"
```

- [ ] **Step 2: Create favicon**

Easiest path: use the M4 logo, resize to 32x32 manually (or via any image tool). Save as `app/icon.png` — Next.js 13+ automatically generates a favicon from `app/icon.png` (or `app/icon.svg`).

```bash
# If the user has ImageMagick available:
magick "HIVE AI FILM FEST/public/logo-m4.png" -resize 32x32 "HIVE AI FILM FEST/app/icon.png"
# Otherwise: open logo-m4.png in any image editor, export at 32x32, save as app/icon.png
```

- [ ] **Step 3: Run build to confirm metadata wires up**

```bash
npm run build
```
Expected: build succeeds. The OG image and favicon should be referenced in the HTML output.

- [ ] **Step 4: Commit**

```bash
git add "HIVE AI FILM FEST/public/og-image.png" "HIVE AI FILM FEST/app/icon.png"
git commit -m "feat(hive): OG image + favicon from M4 logo"
```

---

## Task 25: End-to-end smoke test

This is a manual verification task that exercises the full flow.

- [ ] **Step 1: Verify `.env.local` has all 4 Airtable values from Task 9**

```bash
grep -c "AIRTABLE_" "HIVE AI FILM FEST/.env.local"
```
Expected: 4

- [ ] **Step 2: Start dev server**

```bash
npm run dev
```
Open http://localhost:3000.

- [ ] **Step 3: Verify visual elements**

Check each:
- Logo M4 visible in hero, with gentle ondeo animation.
- Wordmark "HIVE / AI FILM FEST" in verde + chromatic shift.
- Tagline "Cine de autor en la era de la IA." visible.
- Both CTAs work and scroll to `#creator` and `#audience`.
- Manifiesto section reads correctly.
- Both forms render with all fields.
- Footer shows "by COLMEN IA", contact email, edition stamp.

- [ ] **Step 4: Submit creator form**

Fill in valid data, click "Inscribirme". Verify:
- No errors shown.
- Success message replaces the form.
- A new row appears in the Airtable `Creators` table.

- [ ] **Step 5: Submit audience form**

Fill in valid data, click "Suscribirme". Verify:
- Success message replaces the form.
- A new row appears in the Airtable `Audience` table.

- [ ] **Step 6: Test mobile layout**

In browser dev tools, switch to mobile viewport (375x812). Verify:
- No horizontal scroll.
- Forms stack vertically.
- CTAs are tappable.
- Text remains legible.

- [ ] **Step 7: Lighthouse check**

In Chrome DevTools, run Lighthouse on http://localhost:3000 (Desktop). Verify:
- Performance ≥ 90.
- Accessibility ≥ 90.
- Best Practices ≥ 90.

If any score is < 90, file the issue inline as a follow-up task; do not block the smoke.

- [ ] **Step 8: Run the full test suite once more**

```bash
npm test
```
Expected: all tests pass.

- [ ] **Step 9: No commit (manual verification only)**

---

## Task 26: Deployment notes (Vercel)

This is documentation, not code, so the implementer (or user) can deploy.

- [ ] **Step 1: Create `DEPLOY.md` in `HIVE AI FILM FEST/`**

```markdown
# HIVE AI FILM FEST — Deploy

## First-time deploy (Vercel)

1. Push the branch to GitHub.
2. In Vercel: Add New → Project → Import the repo.
3. Set **Root Directory** to `HIVE AI FILM FEST`.
4. Framework Preset: Next.js (auto-detected).
5. In **Environment Variables**, add the 4 Airtable values from `.env.local`:
   - `AIRTABLE_API_KEY`
   - `AIRTABLE_BASE_ID`
   - `AIRTABLE_CREATORS_TABLE_ID`
   - `AIRTABLE_AUDIENCE_TABLE_ID`
6. Deploy. Vercel runs `npm run build` and serves the result.
7. Set the production domain (e.g. `hive.colmenia.co`) under **Domains**.

## Re-deploys

Every push to the configured branch triggers a redeploy. No manual action needed.

## Rolling back

In Vercel → Deployments → click any previous deployment → Promote to Production.
```

- [ ] **Step 2: Commit**

```bash
git add "HIVE AI FILM FEST/DEPLOY.md"
git commit -m "docs(hive): vercel deployment notes"
```

---

## Done

After Task 26 the landing is ready: built, tested, documented, and committed. The implementer (or user) deploys via the steps in `DEPLOY.md`.

**Open items not in this plan (post-MVP per spec § 10):**
- Real short-film submissions / file upload.
- Public voting.
- Schedule / jury / sponsors pages.
- Internationalization.
- Automatic confirmation email after registration.

**Polish items from spec § 7 / § 8.4 that were deliberately deferred (mark as polish PRs):**
- Pixel particles dispersos en hero/footer (spec § 7 #4) — small CSS or SVG decoration.
- Honeycomb pixel pattern background (spec § 7 #5) — subtle background texture.
- Parallax sutil del logo en hero (spec § 8.4) — scroll-driven transform.
- "RENDERING_" loading screen <1s (spec § 8.4) — first-paint flourish.

These are intentionally absent from Tasks 1–26. They add visual polish but don't gate the landing's core function (capturing creator + audience registrations). Implement them as separate follow-up PRs once the base ships.
