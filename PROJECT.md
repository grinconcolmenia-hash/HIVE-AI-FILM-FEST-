# HIVE AI FILM FEST

> *Cine de autor en la era de la IA.*

Festival colombiano de cortometrajes generados con inteligencia artificial, impulsado por COLMEN IA.

---

## Estado actual del proyecto

**Fase:** Manual de marca + plan de implementación — completos y aprobados. Implementación de la landing — pendiente.

| Entrega | Estado | Documento |
|---|---|---|
| Brainstorming de marca | ✅ Completo | `docs/superpowers/specs/2026-05-12-hive-ai-film-fest-brand-and-landing-design.md` |
| Plan de implementación | ✅ Completo y commiteado | `docs/superpowers/plans/2026-05-12-hive-ai-film-fest-landing.md` |
| Landing Next.js | ⏳ Pendiente (26 tasks listas en plan) | — |
| Airtable backend | ⏳ Pendiente (instrucciones en plan task 9) | — |
| Deploy | ⏳ Pendiente | — |

---

## La marca en una página

### Posicionamiento

HIVE AI FILM FEST es una **sub-marca de COLMEN IA** con personalidad propia. No es una variación cosmética — es una rama del árbol con su propio lenguaje visual y voz, manteniendo el ADN de la marca madre (paleta core, una de las fuentes, concepto de "colmena/hive").

**Audiencia:** AI-natives, creadores tech, comunidad artística experimental. Insiders del cine generativo.

**Personalidad:** Tech-art vanguardia underground · estética pixel + riso · verde COLMEN como hero · contraste IA + humano como eje cultural.

### Paleta

| Token | Hex | Rol |
|---|---|---|
| `--color-hive-green` | `#12f280` | Hero (heredado de COLMEN) |
| `--color-hive-magenta` | `#FF0080` | Acento chromatic offset |
| `--color-hive-cyan` | `#00E5CF` | Acento chromatic offset |
| `--color-hive-yellow` | `#FFD400` | Highlight ocasional |
| `--color-hive-black` | `#050505` | Fondo dominante (más oscuro que COLMEN) |
| `--color-hive-white` | `#FFFFFF` | Texto sobre oscuro |

Regla: verde como hero único · magenta/cyan SOLO como acentos chromatic · fondo negro absoluto como base, no claro.

### Tipografía

| Rol | Fuente | Origen |
|---|---|---|
| Display / titulares / wordmark | **VT323** | Nueva en HIVE (Google Fonts) |
| Subtítulos | Tilt Neon | Heredada de COLMEN IA |
| Body / UI | Poppins | Heredada de COLMEN IA |

El wordmark canónico "HIVE AI FILM FEST" va en VT323 uppercase con chromatic text-shadow (`2px 0 0 magenta, -2px 0 0 cyan`).

### Logo

Dos finalistas — la decisión final se toma cuando se vean aplicados en la landing real:

| | Imagen | Carácter |
|---|---|---|
| **M4 · Strip Flow** (principal recomendado) | ![M4](docs/brand/logo-M4.png) | Tira de película pixel curvándose en 3D · verde nativo sobre negro · abeja pixel en el frame central · cinematográfico y animable |
| **M2 · Multi-exposure Stack** (backup editorial) | ![M2](docs/brand/logo-M2.png) | 3 frames pixel superpuestos en magenta/cyan/verde · stop-motion · más editorial-multicolor |

Ambos generados con `gpt-image-1` durante el brainstorming, sobre la dirección **pixel-art + riso color separation**.

### Voz

**Híbrido tech + curatorial.** Español con tecnicismos estratégicos. Confiado, declarativo, accesible para outsiders pero respetado por insiders.

Términos permitidos: *generativo, cortometraje IA, modelo, render, prompt* (con moderación).
Términos prohibidos: jerga marketera ("revoluciona", "disrupción"), tecnicismos sin contexto.

### Tagline

> **Cine de autor en la era de la IA.**

Posicionamiento curatorial puro — el contraste IA + humano (humano como autor / IA como herramienta) es el eje cultural del festival.

### Sistema gráfico

- Frame de película como marco contenedor
- Stamps técnicos en VT323 mono (ej: `EDITION 01 / 2026 / CO`, `OPEN CALL`)
- Glitch dividers (línea verde con offset magenta+cyan)
- Pixel particles dispersos (post-MVP)
- Honeycomb pattern background opcional (post-MVP)

**Nunca:** bokeh/glow soft, gradientes esfumados de COLMEN, fotografía realista.

---

## La landing en una página

**Stack:** Next.js 16 + React 19 + Tailwind v4 + Vitest + Zod + Airtable REST.

**Objetivo:** Capturar dos tipos de visitantes con flows distintos:
- **Creadores** → se inscriben como creador (no envían corto aún, eso vendrá en otra fase)
- **Audiencia** → se suscriben para enterarse de finalistas, programa, eventos

**Estructura — 4 secciones minimalistas:**

```
┌──────────────────────────────────────────────────┐
│ HERO                                              │
│   Logo M4 animado + wordmark VT323                │
│   Tagline · 2 CTAs (Soy creador / Sumar a lista)  │
├──────────────────────────────────────────────────┤
│ MANIFIESTO                                        │
│   "Manifiesto" + 2 párrafos                       │
│   Frase ancla "Hecho por máquinas. Dirigido       │
│   por humanos." (anchor para identidad)           │
├──────────────────────────────────────────────────┤
│ FORMS — 2 columnas                                │
│   ┌───────────────┐  ┌───────────────┐            │
│   │ CREADOR       │  │ AUDIENCIA     │            │
│   │ name, email,  │  │ name, email,  │            │
│   │ ciudad, nivel,│  │ ciudad (opc.) │            │
│   │ tools, port.  │  │               │            │
│   └───────────────┘  └───────────────┘            │
├──────────────────────────────────────────────────┤
│ FOOTER                                            │
│   "by COLMEN IA" · contacto · stamp HIVE          │
└──────────────────────────────────────────────────┘
```

**Backend:** `POST /api/register` (Next.js route handler) → Zod validation → Airtable REST insert. Dos tablas: `Creators` y `Audience` en una base "HIVE Festival".

**Hosting:** Vercel. Dominio sugerido: `hive.colmenia.co` o `hiveaifilmfest.co`.

---

## Decisiones tomadas (cronología)

1. **Relación con COLMEN IA** → Sub-marca con personalidad propia (no hermana cercana, no spin-off independiente)
2. **Personalidad** → Tech-art vanguardia underground (descartadas: cinéfila pura, pop masiva, híbrida tibia)
3. **Formato del festival** → Flexible, sin definir aún (puede escalar a cualquiera)
4. **Tratamiento del nombre** → "HIVE AI FILM FEST" full lockup (no abreviaciones, no acrónimos)
5. **Dirección visual** → Pixel + Riso (descartadas: brutalista glitch original, editorial limpia, atmospheric A24, modernist Bauhaus, holographic, neón)
6. **Logo** → M4 + M2 finalistas (decisión final al aplicar)
7. **Display font** → VT323 (descartadas: Bungee, Pixelify Sans, Major Mono)
8. **Voz** → Híbrido tech + curatorial
9. **Tagline** → "Cine de autor en la era de la IA." (descartadas: variantes con "humanos vs máquinas" más directas)
10. **Landing flow** → 2 flows (creadores + audiencia), creadores se inscriben como creador (no envían corto)
11. **Landing estructura** → 4 secciones minimalistas (descartadas: 7 secciones rica con jurado/aliados, 4 secciones teaser)
12. **Stack** → Next.js (alineado con la web de COLMEN IA)

---

## Artefactos generados durante el brainstorming

Durante la sesión generamos múltiples direcciones visuales para llegar a la marca final. Los archivos viven en `.superpowers/brainstorm/` (gitignored — son scratch, no entran al repo):

- **Direcciones de logo evaluadas:** glitch family (G0–G4), creative multicolor (C1–C4), riso adapted (R1–R4), film roll (F1–F4), motion (M1–M4)
- **Key visual original brutalista** (descartado por demasiado agresivo) — copiado a `docs/brand/keyvisual-original-brutalist.png` como referencia histórica
- **Sistema completo de tipografía evaluado:** Bungee, VT323, Pixelify Sans, Major Mono Display

La carpeta `.superpowers/` está en `.gitignore`. Los assets de marca finales (logos M4 + M2) se copiarán a `public/` durante la implementación.

---

## Próximos pasos (de aquí en adelante)

1. **Ejecutar plan de implementación** — 26 tasks bite-sized TDD en `docs/superpowers/plans/2026-05-12-hive-ai-film-fest-landing.md`. Estado: branch `feat/hive-landing` creada, plan commiteado, ejecución pendiente.
2. **Provisionar Airtable base + tablas** — manual o vía Airtable MCP (Task 9 del plan documenta el schema).
3. **Configurar dominio + deploy en Vercel** — después de que las 26 tasks pasen el smoke test (Task 25).
4. **Polish post-MVP** — parallel sutil del logo, "RENDERING_" loading screen, pixel particles, honeycomb pattern (todos documentados en el plan).

---

## Estructura del repo

```
HIVE AI FILM FEST/
├── PROJECT.md                          ← este archivo
├── .gitignore                          ← incluye .superpowers/ y dependencias Next.js
├── docs/
│   ├── superpowers/
│   │   ├── specs/
│   │   │   └── 2026-05-12-...-design.md   ← spec del manual de marca
│   │   └── plans/
│   │       └── 2026-05-12-...-landing.md  ← plan de implementación (26 tasks)
│   └── brand/
│       ├── logo-M4.png                 ← finalista principal
│       ├── logo-M2.png                 ← backup editorial
│       └── keyvisual-original-brutalist.png  ← referencia histórica
├── COLMEN IA Design System (1)/        ← assets heredados (no se modifica)
└── .superpowers/                       ← brainstorm scratch (gitignored)
```

Cuando se ejecute el plan se agregarán: `app/`, `components/`, `lib/`, `content/`, `public/`, `tests/`, `package.json`, etc.

---

## Reglas de proceso (memoria persistente para futuras sesiones)

- Toda task de frontend invoca la skill `frontend-design` antes de implementar.
- Toda task de frontend captura screenshot + revisa visualmente antes de declarar terminado.
- Voz HIVE: híbrido tech + curatorial. Español con tecnicismos estratégicos.

---

*Documento generado: 2026-05-12. Branch actual: `feat/hive-landing`. Última actualización tras: spec + plan commiteados, antes de iniciar implementación.*
