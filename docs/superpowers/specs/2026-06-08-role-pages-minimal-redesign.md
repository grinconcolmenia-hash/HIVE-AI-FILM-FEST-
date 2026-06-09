# Rediseño minimal de las páginas de rol

**Fecha:** 2026-06-08
**Afecta:** `components/hive/role-page/RolePage.tsx`, `content/copy.ts` (rolePages),
`app/{creador,audiencia,patrocinador}/page.tsx`

## Problema

Las páginas de rol se ven cargadas: 4 bloques numerados gigantes con aire muerto
(número enorme + párrafo corto) y muros de 6-8 bullets (reglas, premios, programa,
tiers). Ritmo irregular, denso, larga de recorrer. No es elegante ni diciente.

## Objetivo

Páginas **minimal casi-de-una-pantalla**: hero (ya elegante) → una **ficha del rol**
compacta a 2 columnas → formulario. Contenido **híbrido**: esencia en pocas palabras
+ solo los datos imprescindibles, presentados con elegancia. La letra chica se va.

## Estructura nueva

```
[NAV]
[HERO]            (sin cambios — render fundido + título + bubble)
[FICHA DEL ROL]   bloque único, 2 columnas, sin tarjetas
[FORM]            (tightened)
[FOOTER]
```

Se eliminan los 4 bloques `rp-block` numerados y los `<ul>` de bullets.

### Ficha del rol (2 columnas)

- **Izquierda — identidad + ruta:**
  - `identity`: una frase ancla diciente (destilación de "¿quién eres?").
  - `steps`: 3 pasos como **timeline fina** (número · título · una línea), unidos por
    una línea, sin cajas.
- **Derecha — datos:**
  - `facts`: 3-4 pares **label · valor** (ficha técnica).
  - `highlight`: bloque destacado del rol como **dato grande** (`label` + items
    `{ big, small }`): premios en cifras / fechas-precios / tiers.
  - `note`: una línea muteada con los extras.

## Modelo de datos nuevo (`copy.rolePages.<role>`)

Reemplaza el union confuso `sections: (body | steps | bullets)[]` por:

```ts
{
  eyebrowTop, heroEyebrow, heroTitle, heroBody, dialog,  // hero (igual)
  identity: string,
  steps: { n: string; title: string; desc: string }[],   // 3
  facts: { label: string; value: string }[],             // 3-4
  highlight: { label: string; items: { big: string; small: string }[] },
  note: string,
  formTitle: string,
}
```

`RolePage` pierde la prop `sections`/`formNum` y gana `identity`, `steps`, `facts`,
`highlight`, `note`. Se borra el tipo `RoleSection`.

## Contenido destilado

### Creador (verde)
- identity: "La IA es la herramienta. El autor sigues siendo tú."
- steps: 01 Inscríbete · 02 Subís tu corto · 03 Curaduría (30 abr 2026)
- facts: Duración · máx 7 min / Formato · 100% con IA / Convocatoria · 15 ene – 15 mar 2026 / Idioma · ES o subtitulado
- highlight "Premios": $10M Mejor cortometraje · $5M Mejor uso de IA · $3M Premio del público
- note: "Exhibición en Bogotá, mentoría con un director colombiano y prensa del festival. El autor conserva los derechos."

### Audiencia (cian)
- identity: "Ves el cine del futuro antes de que sea futuro."
- steps: 01 Sumate a la lista · 02 Recibí el programa (~mar 2026) · 03 Vení al festival (12–14 jun · Bogotá)
- facts: Fechas · 12–14 jun 2026 / Sede · Bogotá / Día · $35.000 COP / Abono · $80.000 COP
- highlight "Qué incluye": Finalistas (cortos curados + premiación) · Masterclasses (Sora, Veo, Runway) · Paneles (dirección, IA y derechos)
- note: "Tres días, una fiesta de clausura abierta, y el cine que viene."

### Patrocinador (magenta)
- identity: "Estás adentro desde la primera edición, no desde la quinta."
- steps: 01 Contanos quién eres · 02 Conversamos (48 h) · 03 Diseñamos el paquete (a medida)
- facts: Edición · 01 · 2026 / Audiencia · creativa, técnica y joven / Alcance · prensa de cine, tech y cultura
- highlight "Aliados": Mecenas (logo principal · naming · 8 VIP) · Aliado (logo en programa · prensa · 4 entradas) · Patrón (mención digital · créditos · 2 entradas)
- note: "Asociación con la nueva narrativa cultural colombiana."

## Fuera de alcance (YAGNI)

- El hero no cambia (ya quedó bien con el blend).
- Sin acordeones ni "ver bases completas" — la letra chica se elimina, no se esconde.
- Formularios sin cambios estructurales (solo se ajusta el rótulo de sección).
