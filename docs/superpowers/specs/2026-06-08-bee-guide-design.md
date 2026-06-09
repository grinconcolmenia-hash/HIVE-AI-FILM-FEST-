# BeeGuide — la abeja-Navi de "Elige tu puerta"

**Fecha:** 2026-06-08
**Sección afectada:** `components/hive/sections/RoleTriptych.tsx` (`#roles`, eyebrow "── 02 / ELIGE TU PUERTA")

## Objetivo

Un guía estilo videojuego — una abeja obrera pixel-art tipo Navi — que recibe al
usuario al entrar a la sección de las tres puertas (creador / audiencia /
patrocinador) y lo orienta con una advertencia juguetona-ominosa, acompañada del
balbuceo "animalese" de Animal Crossing sincronizado con un tecleo letra-por-letra.

## Comportamiento

Al entrar la sección al viewport (una sola vez por carga de página):

1. La abeja "despierta" con un pequeño rebote y empieza su idle (bob vertical +
   aleteo + glow ámbar tenue).
2. Aparece un `PixelBubble` y el texto se **teclea letra por letra**:
   **"Escoge bien tu camino… luego no hay vuelta atrás."**
3. Con **cada letra** suena un **blip** agudo de frecuencia aleatoria (Web Audio
   API), creando el balbuceo "minimininim". Espacios y `…` no suenan → dan el
   ritmo natural del animalese.
4. Al terminar el tecleo, el bocadillo se mantiene ~2 s y hace **fade-out**.
5. La abeja **se queda** flotando en idle suave (pequeña, sin competir con los
   telones).

## Sonido (Web Audio, generado en navegador)

- `OscillatorNode` onda cuadrada/triangular, frecuencia aleatoria por letra en
  ~400–900 Hz, blips de ~60 ms con envelope de ataque/caída corto (GainNode) para
  evitar clicks.
- El `AudioContext` se crea perezosamente y se **desbloquea** (`resume()`) en el
  primer gesto del usuario (scroll / pointerdown / keydown) para cumplir la
  política de autoplay. Si sigue suspendido al disparar, el visual corre igual
  (degradación elegante, sin sonido).
- Audio decorativo → no bloquea ni depende de assets externos. Sin copyright.

## Arquitectura

- **`hooks/useAnimalese.ts`** — encapsula el `AudioContext`, el desbloqueo por
  gesto y expone `blip()`. Aislado y testeable. Devuelve un no-op si Web Audio no
  está disponible.
- **`components/hive/BeeGuide.tsx`** — componente cliente:
  - Grid de la abeja vía `PixelSprite` (cuerpo ámbar `#ffd400` + rayas negras,
    alas translúcidas, ojo grande).
  - `PixelBubble` (accent `--color-hive-yellow`) con el texto tecleado.
  - `IntersectionObserver` (threshold ~0.4) que dispara la secuencia **una sola
    vez** por carga.
  - Estado de tecleo con índice de carácter; llama `blip()` por letra audible.
- Se monta en `RoleTriptych`, después del eyebrow y antes de `<StageRow />`.

## Accesibilidad y bordes

- `prefers-reduced-motion: reduce` → sin tecleo ni sonido; el texto aparece
  completo de inmediato y la abeja queda estática.
- El texto del bocadillo va en el DOM (legible por lectores de pantalla). El
  sprite y el audio son decorativos (`aria-hidden` donde aplique).
- Dispara **una sola vez** por carga (no se repite al subir/bajar scroll).
- Si el `AudioContext` no se pudo desbloquear, todo el visual sigue funcionando.

## Fuera de alcance (YAGNI)

- Sin comportamiento reactivo al hover de cada telón (el guía es solo de entrada).
- Sin toggle de mute persistente (el sonido es one-shot y corto).
- Sin reproducción del clip real de Animal Crossing (copyright).
