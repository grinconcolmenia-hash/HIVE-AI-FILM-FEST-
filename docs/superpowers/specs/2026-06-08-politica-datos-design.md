# Spec — Política de Tratamiento de Datos Personales + Consentimiento

**Fecha:** 2026-06-08
**Proyecto:** HIVE AI Film Fest
**Jurisdicción:** Colombia — Ley 1581 de 2012 (Habeas Data) + Decreto 1377 de 2013, supervisión SIC.
**Responsable del Tratamiento:** Gabriel Rincón — contacto PQR: g.rincon@colmenia.co — Colombia.

## Objetivo

Cumplir la normativa colombiana de protección de datos para un sitio que recoge datos
personales vía 3 formularios (creador, audiencia, patrocinador) y que a futuro permitirá
subir contenido audiovisual. Entregables:

1. Pantalla pública con la Política de Tratamiento de Datos completa.
2. Mecanismo de consentimiento previo, expreso e informado en los 3 formularios.
3. Registro de la autorización como prueba ante la SIC.

## Decisiones tomadas (brainstorming)

- **Alcance video:** la política cubre el contenido audiovisual desde ya, aunque la subida
  se active técnicamente más adelante (a prueba de futuro).
- **Responsable:** persona natural (Gabriel Rincón); se expone nombre + email de contacto, no la cédula.
- **Presentación del consentimiento:** checkbox obligatorio (no pre-marcado) + enlace a la
  pantalla completa de la política. Sin resumen embebido, sin modal.
- **Cookies:** solo estrictamente necesarias, sin analítica de terceros → no se requiere banner.
  Se menciona brevemente en la política.

## Arquitectura y archivos

| Pieza | Archivo | Qué hace |
|---|---|---|
| Pantalla de política | `app/politica-de-datos/page.tsx` | Ruta `/politica-de-datos`, renderiza la política con la estética brutal/pixel. |
| Contenido legal | `content/legal.ts` | Texto de la política como objeto estructurado por secciones. Separado de `copy.ts`. |
| Checkbox de consentimiento | `components/hive/forms/ConsentCheckbox.tsx` | Checkbox reutilizable (no pre-marcado) con enlace a `/politica-de-datos`. |
| Validación | `lib/validation.ts` | Añadir `consent: z.literal(true)` a los 3 esquemas. |
| Endpoint | `app/api/register/route.ts` | Mapear `consent` + timestamp a Airtable; rechazar si falta. |
| Footer | `components/hive/sections/Footer.tsx` | Enlace "Política de Datos" en el colofón. |

**Por qué ruta dedicada (no modal):** enlazable, indexable y accesible públicamente de forma
permanente, como valora la SIC.

## Contenido de la política (`/politica-de-datos`)

Diez secciones, en orden, cubriendo el Decreto 1377 art. 13:

1. **Identificación del Responsable** — Gabriel Rincón, PQR g.rincon@colmenia.co, Colombia.
2. **Definiciones** — titular, tratamiento, dato sensible, encargado, autorización (según Ley 1581).
3. **Datos recogidos y finalidad**, por rol:
   - *Creador:* nombre, email, ciudad/país, nivel, herramientas, portfolio, cómo nos conoció → gestionar inscripción y curaduría.
   - *Audiencia:* nombre, email, ciudad → enviar información del festival.
   - *Patrocinador:* empresa, nombre, email, tier, mensaje → contacto comercial.
4. **Contenido audiovisual (a futuro)** — al subir videos el creador declara ser titular de
   los derechos, autoriza su exhibición en el festival, y se compromete a contar con
   autorización de imagen de las personas que aparezcan. Manejo reforzado si hay menores de
   edad o datos sensibles.
5. **Encargados y transferencia internacional** — los datos se almacenan en **Airtable
   (servidores en EE. UU.)** como Encargado; se informa la transferencia internacional (exigido por la ley).
6. **Derechos del titular** — conocer, actualizar, rectificar, suprimir, y revocar la
   autorización; cómo ejercerlos escribiendo a g.rincon@colmenia.co.
7. **Procedimiento de consultas y reclamos (PQR)** — consultas: 10 días hábiles; reclamos:
   15 días hábiles (prorrogables según la ley).
8. **Seguridad de la información** — medidas razonables para proteger los datos.
9. **Cookies** — solo cookies estrictamente necesarias; sin seguimiento de terceros.
10. **Vigencia** — entrada en vigencia 08/06/2026; vigencia de las bases de datos.

## Mecanismo de consentimiento

En los 3 formularios, antes del botón de envío:

> ☐  He leído y acepto la **Política de Tratamiento de Datos Personales** y autorizo el
> tratamiento de mis datos según la Ley 1581 de 2012.

- Checkbox **no pre-marcado**, obligatorio. "Política de Tratamiento de Datos Personales" es
  enlace a `/politica-de-datos`, abierto en **nueva pestaña** (no se pierde lo escrito en el form).
- **Validación cliente + servidor:** `consent: z.literal(true)` en los 3 esquemas Zod. Sin
  marcar → error y no envía. El servidor rechaza (400) si `consent` no es `true` (doble barrera).
- **Registro de la autorización (prueba):** se guardan en Airtable los campos `Consent` (true)
  y `Consent At` (timestamp ISO) en cada registro.
- **Estética:** lenguaje brutal/pixel, consistente con `BrutalButton` e inputs existentes;
  operable por teclado, label asociado.

### Acción manual requerida (fuera de código)

Agregar en las **3 tablas de Airtable** (creadores, audiencia, patrocinadores) dos campos:
`Consent` (checkbox/boolean) y `Consent At` (texto o fecha). Sin estos campos el mapeo fallará.

## Pruebas y verificación

- **Unitarias (Zod):** envío sin `consent: true` falla; con `true` pasa, en los 3 roles.
- **API:** `/api/register` rechaza con 400 cuando falta el consentimiento (aunque se salte el cliente).
- **Render:** `/politica-de-datos` carga y muestra las 10 secciones; el enlace desde cada form llega correctamente.
- **Manual:** enviar cada form sin marcar → bloqueado con mensaje; marcarlo → envía y aparecen `Consent`/`Consent At` en Airtable.
- **Accesibilidad:** checkbox operable por teclado, con label asociado.

## Fuera de alcance (YAGNI)

- Términos y condiciones generales del festival (cesión de derechos de premios, reglamento) — documento aparte si se necesita.
- Banner de cookies (no hay analítica de terceros).
- Subida técnica de archivos de video (solo se cubre legalmente; la implementación llega después).
- Registro de la base de datos en el RNBD de la SIC (trámite administrativo del responsable, no de código).

## Referencias

- Ley 1581 de 2012: http://www.secretariasenado.gov.co/senado/basedoc/ley_1581_2012.html
- Decreto 1377 de 2013 (Gestor Normativo): https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981
- SIC — Preguntas frecuentes PDP: https://sic.gov.co/preguntas-frecuentes-pdp
- SIC — Política modelo: https://sedeelectronica.sic.gov.co/politica-de-tratamiento-de-datos-personales
