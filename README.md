# Paso 6 — Autoplay

Pasar imágenes automáticamente cada N segundos, con un botón de play/pausa.

## Cambios respecto a paso5

- Nueva propiedad `secondsDelay` (atributo `seconds-delay`). Si es `> 0`, el carrusel arranca en autoplay.
- Estado interno `playing` para saber si está corriendo.
- `#play()`, `#stop()` y `#toggle()` controlan un `setInterval`.
- Botón de control con icono `play`/`stop` según el estado. Usa `aria-pressed` para transmitir el estado al lector de pantalla.
- `disconnectedCallback()` llama a `#stop()` para no dejar intervalos colgados.

## Uso

```html
<!-- Sin autoplay (como en paso 5) -->
<simple-carousel>...</simple-carousel>

<!-- Con autoplay cada 3 segundos y botón de pausa -->
<simple-carousel seconds-delay="3">...</simple-carousel>
```

## Detalles

- Si `secondsDelay` es 0 o no se pasa, el botón de control **no se renderiza** y el componente se comporta igual que en paso 5.
- El botón de control alterna la clase `play`/`stop` que pinta el icono con CSS puro (no imágenes).
- `aria-pressed="true"` cuando está corriendo: los lectores de pantalla dirán "pause autoplay, pressed".

## Mejoras posibles (no implementadas aquí)

- Pausar al hacer hover o focus.
- `prefers-reduced-motion: reduce` → no arrancar autoplay aunque se pida.
- Exponer un evento `carousel-change` con el índice actual.

Siguiente paso: tests automatizados.

---

Workshop: [https://www.youtube.com/watch?v=VAhQRA9NurA](https://www.youtube.com/watch?v=VAhQRA9NurA)
