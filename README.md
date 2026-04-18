# Paso 5 — Accesibilidad

El contenido ya es indexable (paso 4). Ahora hacemos el componente usable con teclado y con lectores de pantalla.

## Cambios respecto a paso4

- **Semántica correcta:** los `<div>`/`<span>` con `@click` pasan a ser `<button type="button">`. Enter y Espacio ya funcionan sin código extra.
- **Rol del contenedor:** `<section role="region" aria-roledescription="carousel" aria-label="Image carousel">`.
- **Labels en los controles:** `aria-label="Previous image"` / `"Next image"` / `"Image N of M"`.
- **Indicadores como tablist:** `role="tablist"` + `role="tab"` + `aria-selected` en cada botón.
- **Navegación por teclado:** `ArrowLeft` / `ArrowRight` cambian de imagen. El contenedor es focuseable con `tabindex="0"`.
- **Live region:** la descripción tiene `aria-live="polite"` para que los lectores de pantalla anuncien el cambio al navegar.
- **Focus visible:** `:focus-visible` con contorno en los controles y el contenedor.

## Checks que puedes hacer

- Tab llega a las flechas, a los indicadores y al contenedor.
- Con el contenedor enfocado, `←` y `→` cambian de imagen.
- Espacio/Enter sobre cualquier botón lo activan.
- Con NVDA/VoiceOver activo, al llegar al componente se anuncia "Image carousel, carousel, region" y al pulsar flechas se lee la nueva descripción.
- Con JS desactivado, las imágenes y sus `alt` siguen visibles en el light DOM (herencia de paso 4).

## Detalles a observar

- Los `<button>` dentro del shadow DOM no rompen la accesibilidad: los lectores de pantalla sí atraviesan el shadow root en este caso concreto porque el propio host está en el árbol accesible.
- El `aria-live="polite"` en la descripción **y** en la imagen puede duplicar anuncios en algunos lectores. Si te molesta, quita uno y decide cuál prefieres que se lea.
- El contenedor focuseable (`tabindex="0"`) es opcional: si prefieres que las flechas sólo funcionen cuando un control tiene foco, elimina el `tabindex` y el `keydown` global.

En el siguiente paso: autoplay con control de play/stop.

---

Workshop: [https://www.youtube.com/watch?v=VAhQRA9NurA](https://www.youtube.com/watch?v=VAhQRA9NurA)
