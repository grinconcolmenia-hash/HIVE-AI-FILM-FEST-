# HIVE AI FILM FEST — Manual de marca + Landing de inscripción

**Fecha:** 2026-05-12
**Cliente:** COLMEN IA (Gabriel Rincón)
**Proyecto:** Sub-marca HIVE AI FILM FEST + landing page de inscripción

---

## 1. Resumen ejecutivo

**HIVE AI FILM FEST** es el festival de cortometrajes generados con inteligencia artificial impulsado por COLMEN IA, con sede en Colombia. Esta especificación define dos entregas conectadas:

1. **Variación del manual de marca COLMEN IA** — HIVE como sub-marca con personalidad propia, hermana pero diferenciada.
2. **Landing page de inscripción** — captura de creadores y audiencia con dos flows distintos.

**Tagline:** *Cine de autor en la era de la IA.*

**Personalidad declarada:** tech-art vanguardia underground · estética pixel + riso · verde COLMEN como hero · contraste IA + humano como eje cultural.

**Estado inicial del repo:** la carpeta `HIVE AI FILM FEST/` actualmente solo contiene `COLMEN IA Design System (1)/` (assets heredados). El proyecto Next.js se inicializa desde cero en la raíz, copiando o referenciando los tokens necesarios del design system de COLMEN.

---

## 2. Relación con la marca madre

HIVE es **sub-marca con personalidad propia**. No es una variación cosmética; es una rama del árbol COLMEN IA con su propio lenguaje visual y voz, manteniendo continuidad de ADN (paleta core, una de las fuentes, concepto de "colmena/hive").

| Atributo | COLMEN IA | HIVE AI FILM FEST |
|---|---|---|
| Categoría | SaaS de ventas + Staff Enhancing | Festival cultural de cine generativo |
| Tono | Calmo, controlado, B2B confiable | Tech-art vanguardista, curatorial-tech |
| Color hero | Neón verde sobre claro o oscuro | Neón verde + chromatic shift (magenta/cyan) sobre **oscuro** dominante |
| Tipografía display | Anta (geométrica clean) | **VT323** (pixel CRT terminal) |
| Símbolo | Abeja + caja isométrica solid | Abeja + frame de película pixel + riso multicolor |
| Endoso | — | "by COLMEN IA" presente en pie de página |

La conexión narrativa: *colmena → hive → red de creadores que producen cine con IA*. El idioma cambia (inglés en el wordmark) pero el concepto se sostiene.

---

## 3. Sistema de color

Hereda los tokens de COLMEN IA y agrega dos tintas chromatic riso como **acentos primarios** (no como hero — esos roles los mantiene el verde).

```css
/* Heredados de COLMEN IA */
--color-neon-green:    #12f280;  /* HERO */
--color-near-black:    #151716;  /* fondo dominante en HIVE */
--color-white:         #ffffff;
--color-dark-green:    #09562c;
--color-electric-blue: #0f3bfe;  /* uso reducido */

/* Nuevos en HIVE — acentos chromatic riso */
--hive-magenta:        #FF0080;  /* offset chromatic + acento */
--hive-cyan:           #00E5CF;  /* offset chromatic + acento */
--hive-yellow:         #FFD400;  /* highlight ocasional, riso */

/* Roles semánticos HIVE */
--hive-bg-base:        #050505;  /* fondo dominante (más negro que COLMEN) */
--hive-fg-hero:        var(--color-neon-green);
--hive-fg-on-dark:     var(--color-white);
--hive-accent-1:       var(--hive-magenta);
--hive-accent-2:       var(--hive-cyan);
```

**Reglas:**
- Verde neón es **hero único**; magenta y cyan son acentos, nunca hero solos.
- Fondo base de HIVE es **negro profundo** (#050505), más oscuro que el negro semántico de COLMEN.
- El azul eléctrico de COLMEN se usa muy esporádicamente (gradientes especiales).
- Chromatic aberration: cualquier elemento bold puede llevar offset magenta+cyan sutil (1-3 píxeles) sobre verde, simulando misregistración riso.

---

## 4. Sistema tipográfico

Hereda 2 de las 3 fuentes COLMEN y reemplaza la display.

| Rol | Fuente | Origen | Uso |
|---|---|---|---|
| **Display / titulares / wordmark** | **VT323** | Nueva en HIVE | H1 grandes, wordmark, technical stamps, frame counters |
| **Subtítulos / acentos** | Tilt Neon | Heredada COLMEN | H3, taglines secundarios, labels |
| **Body / UI** | Poppins | Heredada COLMEN | Párrafos, formularios, navegación, botones |

**Reglas tipográficas HIVE:**

```css
--hive-font-display:   'VT323', monospace;        /* CRT pixel */
--hive-font-subtitle:  'Tilt Neon', sans-serif;   /* COLMEN */
--hive-font-body:      'Poppins', sans-serif;     /* COLMEN */

/* H1 wordmark / hero */
font-family: VT323;
font-size: clamp(48px, 12vw, 120px);
line-height: 0.95;
letter-spacing: 0.02em;
text-transform: uppercase;
color: var(--color-neon-green);
text-shadow: 2px 0 0 var(--hive-magenta), -2px 0 0 var(--hive-cyan);

/* H2 sección */
font-family: VT323;
font-size: clamp(32px, 5vw, 56px);
text-transform: uppercase;

/* H3 subtítulo */
font-family: Tilt Neon;
font-size: 20–24px;
color: var(--color-neon-green);

/* Body */
font-family: Poppins;
font-weight: 300–400;
font-size: 16px;
line-height: 1.65;
```

**Wordmark canónico:** "HIVE AI FILM FEST" en VT323 uppercase con chromatic shift verde+magenta+cyan. Stack vertical o lineal según contexto.

---

## 5. Logo / símbolo

**Estado:** dos finalistas guardados, decisión final al aplicarlos en piezas reales (landing, posters, animación).

### M4 · Strip Flow (recomendado para uso principal)
- Pixel art de tira de película curvándose en 3D
- Verde COLMEN hero sobre fondo negro nativo
- Una abeja pixel dentro del frame central
- Cinematográfico, animable (la cinta puede ondear)
- Archivo: `hive-motion-M4.png` (en `.superpowers/brainstorm/`)

### M2 · Multi-exposure Stack (backup / aplicación editorial)
- 3 frames pixel art superpuestos en magenta/cyan/verde
- Stop-motion / time-lapse de la abeja en diferentes posiciones
- Stop-motion editorial, más editorial-multicolor
- Archivo: `hive-motion-M2.png`

**Reglas de uso del logo:**
- Espacio libre mínimo: equivalente a 1 "frame de película" del logo en cada lado.
- Tamaño mínimo: 80px para mantener legibilidad del pixel art.
- Fondo preferente: negro absoluto. Sobre claro: usar variante invertida (no generada aún — pendiente refinamiento).
- Animaciones permitidas: ondear (M4), parpadeo de frames (M2). Nunca distorsión adicional ni glitch agresivo.

**Endoso COLMEN:** texto pequeño "by COLMEN IA" en Poppins SemiBold uppercase, separado del logo principal, siempre en footer o esquina inferior.

---

## 6. Voz y tono

**Híbrido tech + curatorial.** Español con tecnicismos estratégicos. Confiado, accesible para outsiders pero respetado por insiders.

**Reglas:**
- **Idioma base:** español latinoamericano.
- **Términos técnicos permitidos:** "generativo", "cortometraje IA", "modelo", "render", "prompt" (con moderación).
- **Términos prohibidos:** jerga marketera ("revoluciona", "disrupción", "transforma"), tecnicismos sin contexto ("token", "weights", "fine-tune") salvo audiencia muy específica.
- **Casing:** "HIVE AI FILM FEST" en mayúsculas para el wordmark; "HIVE" solo en mayúsculas también; "COLMEN IA" siempre en mayúsculas.
- **Tono:** declarativo, no salesy. Frases cortas. Cero signos de admiración salvo casos puntuales.

**Tagline canónico:** *Cine de autor en la era de la IA.*

**Voz ejemplo:**
> "HIVE es el primer festival colombiano dedicado al cortometraje generado con inteligencia artificial. Una curaduría de obras donde la IA es herramienta y el autor sigue siendo humano."

---

## 7. Sistema gráfico de soporte

Más allá del logo, HIVE usa este set de elementos gráficos consistentes:

1. **Frame de película como marco** — cualquier sección hero o destacada se contiene en un rectángulo con perforaciones pixel a los lados.
2. **Stamps técnicos** — en VT323 mono, color verde, sobre fondo negro: `EDITION 01 / 2026 / CO`, `OPEN CALL`, `RUNTIME 00:01:42`, `FRAME 042`. Ubicación: esquinas de secciones.
3. **Glitch dividers** — línea horizontal de 1px en verde con offset magenta+cyan, como divider entre secciones.
4. **Pixel particles** — pequeños puntos pixel verde + chromatic, dispersos como acento en hero/footer (no en exceso).
5. **Honeycomb pattern background** — patrón hexagonal pixel art en bajo opacity (0.04–0.08) como textura de fondo opcional.

**No usar:**
- Bokeh / luz suave / glow soft (eso es de COLMEN, no de HIVE).
- Gradientes esfumados de COLMEN (gradient-hero, gradient-green-blue).
- Fotografía realista (HIVE es gráfico/ilustrativo).

---

## 8. Landing page

### 8.1 Stack técnico

- **Framework:** Next.js (igual que [PAGINA WEB COLMEN IA](../../../PAGINA%20WEB%20COLMEN%20IA/)).
- **Estilos:** Tailwind + tokens CSS de HIVE en `app/globals.css`.
- **Componentes reutilizables:** importar de la web COLMEN IA cuando aplique (BrutalButton, CornerMark, SectionLabel). Componentes nuevos van en `components/hive/`.
- **Forms backend:** API route en Next.js (`app/api/register/route.ts`) → escribe a **Airtable** (MCP ya configurado en la cuenta del usuario). Una base nueva "HIVE Festival" con dos tablas: `Creators` y `Audience`. La creación de la base + tablas + campos se hace al inicio de la implementación.
- **Hosting:** Vercel (default para Next.js, soporta envs).
- **Dominio:** decidir al final, antes del deploy. Sugerencias: `hive.colmenia.co` (subdominio) o `hiveaifilmfest.co` (dominio propio).
- **Variables de entorno requeridas:** `AIRTABLE_API_KEY`, `AIRTABLE_BASE_ID`, `AIRTABLE_CREATORS_TABLE_ID`, `AIRTABLE_AUDIENCE_TABLE_ID`.

### 8.2 Estructura — 4 secciones minimalistas

```
┌─────────────────────────────────────────────────────────┐
│ 1. HERO                                                  │
│    · Logo M4 (animable, frame ondeando)                  │
│    · Wordmark VT323 grande                               │
│    · Tagline "Cine de autor en la era de la IA."         │
│    · 2 CTAs lado a lado:                                 │
│       [Soy creador →]   [Sumar a la lista]               │
│    · Stamps en esquinas: EDITION 01 / 2026 / COLOMBIA   │
├─────────────────────────────────────────────────────────┤
│ 2. MANIFIESTO                                            │
│    · Subtítulo en Tilt Neon: "Manifiesto"                │
│    · 2-3 párrafos Poppins                                │
│    · Frase ancla destacada (VT323 mediano)               │
│    · Glitch divider abajo                                │
├─────────────────────────────────────────────────────────┤
│ 3. FORMS — dos columnas en desktop, stacked en móvil     │
│    ┌─────────────────┐  ┌─────────────────┐              │
│    │ CREADOR         │  │ AUDIENCIA       │              │
│    │ ─ subt: "Soy    │  │ ─ subt: "Quiero │              │
│    │   creador IA"   │  │   asistir"     │              │
│    │ ─ bullets:      │  │ ─ bullets:      │              │
│    │   · Acceso open │  │   · Invitación │              │
│    │     call       │  │     a finalists│              │
│    │   · Curaduría  │  │   · Programa   │              │
│    │   · Premios    │  │   · Eventos     │              │
│    │ ─ Form:        │  │ ─ Form:        │              │
│    │   · Nombre     │  │   · Nombre     │              │
│    │   · Email      │  │   · Email      │              │
│    │   · Ciudad/País│  │   · Ciudad     │              │
│    │   · Nivel exp. │  │   (opcional)   │              │
│    │   · Tools (ms) │  │                │              │
│    │   · Portfolio  │  │                │              │
│    │ [Inscribirme →]│  │ [Suscribirme →]│              │
│    └─────────────────┘  └─────────────────┘              │
├─────────────────────────────────────────────────────────┤
│ 4. FOOTER                                                │
│    · "by COLMEN IA" + logo COLMEN (chico)                │
│    · RRSS: @hiveaifilmfest (placeholders)                │
│    · Contacto: hive@colmenia.co                          │
│    · Edición 01 · 2026 · Colombia                        │
│    · Stamp pixel: HIVE.AI.FILM.FEST                      │
└─────────────────────────────────────────────────────────┘
```

### 8.3 Schemas de formularios

**`POST /api/register` con body discriminado por `role`:**

```ts
// Creator
type CreatorRegistration = {
  role: 'creator';
  name: string;                  // required
  email: string;                 // required, validado
  cityCountry: string;           // required
  experienceLevel: 'beginner' | 'intermediate' | 'advanced';  // required
  tools: Array<                  // required, multi-select
    'sora' | 'runway' | 'veo' | 'midjourney' |
    'stable-diffusion' | 'kling' | 'pika' | 'other'
  >;
  portfolioUrl?: string;         // optional, validado URL
  howDidYouHear?: string;        // optional
};

// Audience
type AudienceRegistration = {
  role: 'audience';
  name: string;
  email: string;
  city?: string;
};
```

Server escribe a Airtable correspondiente. Respuesta `{ok: true}` o `{ok: false, error}`. UX: confirmación inline + email automático (post-MVP).

### 8.4 Comportamiento visual de la landing

- **Hero:** logo M4 con animación CSS `keyframes` simulando ondeo de cinta (transform sutil cada 4-6s).
- **Scroll:** parallax sutil del logo en hero (no en el resto — distrae).
- **Forms:** focus state con outline verde neón + chromatic shift.
- **CTAs:** botones brutalist (componente `BrutalButton` de la web COLMEN). Variante primary verde sobre negro, ghost verde border.
- **Carga:** screen de "RENDERING_" con cursor parpadeante (homenaje VT323) que dura <1s antes de mostrar contenido.

---

## 9. Arquitectura del repo HIVE

Dentro de `c:/Users/gabri/Desktop/Development COLMEN IA/HIVE AI FILM FEST/`:

```
HIVE AI FILM FEST/
├── app/
│   ├── layout.tsx              # root layout, fuentes, metadata
│   ├── page.tsx                # landing
│   ├── globals.css             # tokens HIVE + base
│   └── api/
│       └── register/route.ts   # POST handler → Airtable
├── components/
│   └── hive/
│       ├── Hero.tsx
│       ├── Manifesto.tsx
│       ├── FormCreator.tsx
│       ├── FormAudience.tsx
│       ├── Footer.tsx
│       ├── PixelLogo.tsx       # logo M4 con animación CSS
│       └── ChromaticText.tsx   # H1/H2 con offset verde/magenta/cyan
├── content/
│   └── copy.ts                 # todo el copy en un solo lugar
├── lib/
│   ├── airtable.ts             # cliente
│   └── validation.ts           # schemas Zod de los forms
├── public/
│   ├── logo-m4.png             # del brainstorm
│   ├── logo-m2.png             # del brainstorm
│   └── favicon.ico             # generado del logo a 16/32/48
├── tests/
│   ├── api/register.test.ts
│   └── forms.test.tsx
├── docs/
│   └── superpowers/
│       └── specs/
│           └── 2026-05-12-hive-...md   # este archivo
├── COLMEN IA Design System (1)/         # tokens heredados (ya existe)
└── package.json
```

---

## 10. Fuera de alcance (post-MVP)

- Submission real de cortos (upload de video, almacenamiento, transcodificación).
- Sistema de votación pública.
- Programación / cronograma con fechas confirmadas.
- Páginas de finalistas, jurado, aliados.
- Internacionalización (por ahora solo español).
- Sistema de tickets / RSVP a evento físico.
- Manual de marca exportable a PDF (esta spec ya cumple esa función internamente).

---

## 11. Criterios de éxito

La entrega cumple si:

1. La landing está deployada en una URL pública con SSL.
2. Un creador puede llenar el form y su data llega a la tabla Airtable `Creators`.
3. Una persona audiencia puede llenar el form y su data llega a la tabla Airtable `Audience`.
4. El logo M4 se ve correctamente en hero a tamaño grande, con animación suave.
5. Mobile: la landing se ve sin layout breaks, los forms son llenables, los CTAs son tappables.
6. Performance: Lighthouse score ≥ 90 en Performance y Accessibility.
7. SEO básico: meta description, OG image (el key visual original brutalist sirve), título correcto.
8. El manual de marca queda documentado en este archivo, accesible para futuras piezas (posters, RRSS, video).

---

## 12. Decisiones tomadas durante el brainstorming

Para trazabilidad — orden y razón de cada decisión:

| Decisión | Opción elegida | Razón |
|---|---|---|
| Relación marca-madre | Sub-marca con personalidad propia | Equilibrio diferenciación vs continuidad |
| Personalidad | Tech-art vanguardia underground | Audiencia AI-natives, comunidad artística experimental |
| Formato del festival | Flexible, sin definir aún | Permitir escalado a futuro sin recommitir |
| Nombre completo | "HIVE AI FILM FEST" full lockup | Claridad para outsiders, honestidad sobre la naturaleza AI |
| Dirección visual | Pixel + Riso (no brutalista, no editorial) | Vibe específico que el usuario validó |
| Logo finalistas | M4 (Strip Flow) + M2 (Multi-exposure) | Aplicación real definirá cuál pega más |
| Display font | VT323 | Pixel CRT alinea con identidad pixel del logo |
| Voz | Híbrido tech + curatorial | Accesibilidad para outsiders + respeto para insiders |
| Tagline | "Cine de autor en la era de la IA." | Curatorial pura, posicionamiento serio |
| Landing flow | 2 flows (creadores + audiencia) con registro de creador (no submission) | Flexible para cualquier fase del festival |
| Landing estructura | 4 secciones minimalistas | Teaser apropiado para fase actual |
| Stack | Next.js | Reutilización de toolchain COLMEN IA |

---

**Próximo paso:** revisión del usuario → plan de implementación (`writing-plans` skill).
