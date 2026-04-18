# Paso 7 — Tests funcionales con `@web/test-runner`

Un componente sin tests es un componente frágil. Aquí añadimos una suite que cubre render, interacción, autoplay, accesibilidad y slot projection.

## Cambios respecto a paso6

- Nuevas dev dependencies: `@web/test-runner` y `@open-wc/testing`.
- `test/simple-carousel.test.js` con 11 tests.
- `web-test-runner.config.mjs` con la configuración mínima.
- Scripts `test` y `test:watch` en `package.json`.

## Cómo correrlos

```bash
npm install
npm test          # una pasada
npm run test:watch  # modo watch
```

## Qué cubren los tests

- **Render inicial**: al montar, se ve la primera imagen con su `alt`.
- **Light DOM indexable**: el `<ul slot="items">` sigue accesible desde `querySelector` (SEO).
- **Navegación por flechas**: `arrow-right` avanza, `arrow-left` hace wrap al final.
- **Indicadores**: click en un indicador salta a esa imagen y marca `aria-selected="true"`.
- **Teclado**: `ArrowLeft` / `ArrowRight` cambian de imagen.
- **Autoplay off**: sin `seconds-delay`, el botón de control no se renderiza.
- **Autoplay on**: con `seconds-delay`, el carrusel avanza solo y `playing=true`.
- **Pausa**: al clicar el botón de control, `playing=false` y deja de avanzar.
- **Región con nombre accesible**: `role="region"`, `aria-roledescription="carousel"`, `aria-label`.
- **A11y automática**: `expect(el).to.be.accessible()` (axe-core integrado en @open-wc/testing).

## Detalles técnicos

- `@open-wc/testing` da `fixture`, `expect`, `html` y un matcher `to.be.accessible()` que corre axe-core.
- Al declarar `<ul slot="items">` dentro del `fixture`, el componente lo ve en su light DOM igual que en producción.
- Los `alt` usan valores cortos ("Alpha", "Bravo") para que los asserts sean triviales.
- Los tests de autoplay usan `seconds-delay="0.1"` (100ms) y `aTimeout(250)` para no alargar la suite.

## Ejercicios propuestos

- Añade un test que compruebe que `disconnectedCallback` detiene el autoplay.
- Añade un test que compruebe que un carrusel vacío (sin `<ul>`) renderiza `No images` sin romperse.
- Añade un snapshot test con `dom.to.equalSnapshot()`.

Último paso: empaquetar y publicar el componente como paquete npm.

---

Workshop: [https://www.youtube.com/watch?v=VAhQRA9NurA](https://www.youtube.com/watch?v=VAhQRA9NurA)
