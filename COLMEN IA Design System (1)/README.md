# COLMEN IA — Design System

## Company Overview

**COLMEN IA** is a Latin American AI/technology company whose name fuses *colmena* (Spanish for "beehive") with *IA* (Inteligencia Artificial — Artificial Intelligence). The brand metaphor is a productive, intelligent hive: organized, collaborative, and powered by algorithms. The company builds AI-powered products that solve customer pain points with calm, controlled precision.

**Tagline vibe:** Technology that works like a hive — collective intelligence, efficient, always buzzing.

---

## Sources

The following materials were provided:

- **Identidad - COLMEN IA ZIP/** — Brand identity package (mounted local folder). Contains:
  - `Logos PNG/` — 15 logo variants (PNG + JPG)
  - `Fondos/` — 7 presentation background images (PPT)
  - `Banners/` — 3 social media / web banners
  - `Tipografías/` — Font files (Anta, Poppins, Tilt Neon)
  - `MANUAL_CORTO_CLAUDE.pdf` — Short brand manual with color palette, typography, and graphic elements
  - `Manual de Marca - COLMEN IA.pdf` — Full brand manual (could not be copied due to file size)
  - `Activos de Marca - COLMEN IA.ai` — Adobe Illustrator source file (not accessible)

No codebase or Figma links were provided. Design system is built entirely from the brand identity package.

---

## CONTENT FUNDAMENTALS

### Language & Tone
- **Primary language:** Spanish (Latin American). All brand communications are in Spanish.
- **Voice:** Professional yet approachable. Confident, modern, tech-forward.
- **Person:** Speaks directly to the client ("nuestros clientes", "nuestros productos") — third-person brand voice, warm and expert.
- **Casing:** ALL CAPS for the brand name: **COLMEN IA** (never "Colmen Ia" or "colmen ia"). Logo wordmark uses uppercase Anta font.
- **Tone:** Calm and controlled — the brand manual explicitly mentions "tranquilidad" and "calma y el control" as emotional values.
- **No emoji** in formal brand materials. Clean, professional visual language only.
- **Numbers:** RGB/CMYK values used in technical docs; brand-facing copy avoids raw numbers.

### Key Copy Examples
- "Solucionar sus puntos de dolor con nuestros productos" (solving customer pain points)
- "La tecnología, la innovación, y el algoritmo que impulsa nuestros productos"
- "La colmena de soluciones que brinda COLMENIA"
- "Tranquilidad, calma y control"

---

## VISUAL FOUNDATIONS

### Color Palette

| Name | Hex | RGB | Role |
|---|---|---|---|
| Neon Green | `#12f280` | 18, 242, 128 | Primary brand color, CTAs, accents |
| Dark Forest Green | `#09562c` | 9, 86, 44 | Depth, dark surfaces, logo on light bg |
| Electric Blue | `#0f3bfe` | 15, 59, 254 | Accent, contrast, gradient partner |
| Near Black | `#151716` | 21, 23, 22 | Primary text, dark backgrounds |
| Pure White | `#ffffff` | 255, 255, 255 | Light surfaces, reversed text |

**Color philosophy:** Neon green is the hero color — it dominates every piece. Dark green provides depth and body. Electric blue is used sparingly as contrast in gradients and accents. Near-black is the text/base color. White is used for reversed text on dark backgrounds and as light surface.

### Typography

| Font | Role | Weights Used | Character |
|---|---|---|---|
| **Anta Regular** | Headlines / Titulares | Regular only | Modern, geometric, high-tech |
| **Tilt Neon Regular** | Subtitles / Subtítulos | Regular (variable) | Rounded, neon-glow feeling |
| **Poppins** | Body / Párrafos | Light, Regular, Medium, SemiBold, Bold, ExtraBold, Black | Classic, clean, highly readable |

- Headlines in **Anta** — uppercase, wide tracking, large scale
- Subtitles in **Tilt Neon** — sentence case or mixed, medium scale
- Body text in **Poppins** — sentence case, comfortable line-height (1.6)
- No serif typefaces used anywhere in the system

### Backgrounds & Textures
- **Gradient backgrounds** are a core visual device — light and dark variants:
  - White-to-neon-green (corner blooms) — light/content slides
  - Dark green-to-neon-green — impactful/cover slides
  - Blue-to-green-to-blue (full spectrum) — high-energy hero slides
  - White-to-blue (cool, calm) — neutral/content slides
- **Honeycomb hexagon pattern** — used as subtle texture overlay (dark green backgrounds). Represents the hive.
- **Bokeh light bubbles** (burbuja de luz) — large soft glowing circles in brand green. Used on dark backgrounds for depth and calm.
- **No photography** in brand materials observed. Purely graphical/illustrative.

### Animation & Motion
- No animation guidelines documented. Brand tone (calm, controlled) suggests smooth, ease-in-out transitions.
- Fade and slide transitions appropriate. Avoid aggressive bounces.

### Layout & Spacing
- Logo mark always appears in **top-right corner** of presentation slides (small, stamp-like)
- "COLMEN IA" wordmark in **bottom-left corner** of slide backgrounds (small caption)
- Generous white space — no clutter
- Content typically left-aligned on slide backgrounds

### Cards & Surfaces
- Cards: rounded corners (8–16px radius), slight drop shadow or border
- Light cards: white background with neon green accent
- Dark cards: near-black (#151716) with neon green highlights
- No left-border accent cards (not in the brand visual language)

### Corner Radii
- Logo icon: ~16px rounded isometric box
- Cards: 8–16px
- Buttons: rounded pill (full radius) or 8px

### Hover / Press States
- Hover: lighter green tint or subtle scale (1.02)
- Press: slight darken or scale down (0.98)
- No underlines on links (icon-forward navigation)

### Imagery Color Vibe
- Purely brand-created graphical assets, no stock photography
- Warm-cool contrast: neon green warmth against cool electric blue
- High contrast, vibrant, tech-forward

### Shadow System
- Outer shadow: `0 4px 24px rgba(18, 242, 128, 0.15)` — green glow on dark bg
- Neutral shadow: `0 2px 12px rgba(0,0,0,0.12)` — on light backgrounds
- No inner shadows documented

### Borders
- 1px borders in neon green or dark green for subtle definition
- Logo uses a bold outlined isometric box as its primary element

---

## ICONOGRAPHY

No custom icon set was provided. The brand uses:
- **The bee + isometric box logo** as the primary visual mark (not used as a generic UI icon)
- **No icon font** or SVG icon library was found in provided materials
- For UI kit, using **Lucide Icons** (CDN: `https://unpkg.com/lucide@latest`) as it matches the brand's clean, modern, slightly rounded stroke style
- No emoji in brand materials

**Logo variants available** (see `assets/logos/`):
- Icon only: black+green, solid green, dark green, white
- Horizontal: black+green (wordmark right), dark green, white
- Vertical: black+green (wordmark below), dark green, white

---

---

## PRODUCTS & SERVICES

COLMEN IA offers four core product lines:

### 1. Growth Lab IA
Entrenamiento estratégico en IA para equipos empresariales.
- Microsoft 365 & Copilot para productividad
- Google Gemini & Google Workspace
- Prompting para Negocio
- Curso Agente de Ventas
- Creación de videos y estáticos IA profesionales
- Cultura del dato: data-driven decisions

### 2. Sales Intelligence Bots
Asistentes de ventas con IA (texto + voz):
- Respuestas en tiempo real, disponibilidad 24/7
- Calificación automática de prospectos
- Captura de datos estratégicos e insights comerciales
- Interacción empática, conversaciones naturales y guiadas
- Optimiza embudo comercial, reduce pérdida de oportunidades

### 3. Automation Engine
Automatización empresarial a la medida:
- Diagnóstico profundo → análisis de procesos comerciales
- Automatización inteligente → implementación con IA
- Eficiencia y crecimiento → optimización de flujos
- Empresa optimizada → negocio convertido en sistema escalable

### 4. Marketing Growth Systems
Marketing digital + IA + data-driven 360°:
- Medios online: SEO, SEM, redes sociales, email, web
- Medios offline: prensa, radio, TV, exterior, eventos
- Experiencia del cliente: atención, personalización, fidelización
- Datos y analítica: métricas, CRM, optimización
- Contenido y creatividad: blog, video, storytelling

### Methodology (4 steps)
1. **Diagnóstico estratégico** — detectamos cuellos de botella y oportunidades
2. **Arquitectura del ecosistema** — diseñamos el sistema ideal
3. **Implementación tecnológica** — construimos automatizaciones, asistentes y flujos
4. **Optimización continua** — mejoramos según datos reales

### Founder
**Gabriel Rincón Hoyos** — Founder de Colmen IA
- Email: g.rincon@colmenia.co
- Tel: 3183491092

### Key Results Copy
- "La empresa deja de sobrevivir y empieza a escalar."
- "Más ventas, crecimiento sostenido, decisiones basadas en datos."
- "No buscas un proveedor más, sino un partner que crezca contigo."
- "Reducción del 70% en tiempos de análisis de proveedores."
- "100% consistencia en decisiones de compra."

---

## File Index

```
README.md                        ← This file
SKILL.md                         ← Agent skill definition
colors_and_type.css              ← CSS variables: colors, type, spacing
fonts/                           ← All font files (Anta, Poppins, Tilt Neon)
assets/
  logos/                         ← 15 logo variants (PNG)
  banners/                       ← 3 social/web banners
  Fondo PPT 1–7.png              ← Presentation slide backgrounds
  MANUAL_CORTO_CLAUDE.pdf        ← Short brand manual
preview/                         ← Design system preview cards (registered in DS tab)
  colors-primary.html            ← Primary color palette
  colors-tints.html              ← Opacity/tint scale
  colors-gradients.html          ← Brand gradients
  type-headline.html             ← Anta typeface specimen
  type-subtitle.html             ← Tilt Neon typeface specimen
  type-body.html                 ← Poppins weights
  type-scale.html                ← Full type scale
  spacing-tokens.html            ← Spacing scale
  spacing-radii.html             ← Border radii
  spacing-shadows.html           ← Shadow system
  components-buttons.html        ← Button variants
  components-inputs.html         ← Form inputs
  components-cards.html          ← Card variants
  components-badges.html         ← Badges & tags
  components-nav.html            ← Navigation bar
  brand-logos.html               ← Logo variants
  brand-backgrounds.html         ← PPT backgrounds
  brand-banners.html             ← Social banners
slides/
  index.html                     ← Slide deck template (deck_stage.js)
  TitleSlide.jsx                 ← Cover/title slide
  ContentSlide.jsx               ← Content slide with bullet points
  SectionSlide.jsx               ← Section divider slide
  DataSlide.jsx                  ← Metrics/stats slide
  ClosingSlide.jsx               ← Thank you/closing slide
ui_kits/
  colmenia/                      ← Main UI kit for COLMEN IA brand
    index.html                   ← Interactive 5-screen prototype
    Components.jsx               ← Core UI components
```
