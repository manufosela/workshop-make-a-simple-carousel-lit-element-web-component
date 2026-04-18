# Paso 4 — Todo el contenido por `<slot>`

Este es el paso clave del workshop. **El contenido vive en el Light DOM**, no en un atributo serializado. Se recupera indexabilidad, robustez y accesibilidad.

## Cambios respecto a paso3

- Desaparecen los atributos `images` e `image-path`.
- Desaparece el array `descriptions` y el slot `descriptions`.
- El consumidor pone un único `<ul slot="items">` con un `<li>` por cada imagen, con un `<img>` dentro y su `alt`.
- El componente lee las imágenes y descripciones del DOM en `connectedCallback()` y construye una sola estructura `items = [{ src, description }]`.

## Uso

```html
<simple-carousel>
  <ul slot="items">
    <li><img src="./images/1.jpg" alt="Descripción de la foto 1" /></li>
    <li><img src="./images/2.webp" alt="Descripción de la foto 2" /></li>
    <li><img src="./images/3.webp" alt="Descripción de la foto 3" /></li>
  </ul>
</simple-carousel>
```

## Lo que ganamos

- **Indexabilidad (SEO):** el HTML del documento contiene las `<img>` reales con sus `alt`. Google las ve como imágenes indexables.
- **Degradación elegante:** si JS falla o tarda, el usuario **sigue viendo una lista de imágenes con sus descripciones** en lugar de un hueco vacío.
- **Accesibilidad:** lectores de pantalla pueden acceder al contenido del light DOM aunque no atraviesen el shadow root.
- **API semántica:** el consumidor escribe HTML normal. No hay que aprender convenciones de atributo JSON.
- **Un solo origen de verdad:** cada `<li>` agrupa imagen + descripción; ya no hay dos arrays que mantener sincronizados.

## Detalle técnico

Dentro del `render()` hay un `<slot name="items">` dentro de un `<div hidden>`:

```html
<div hidden><slot name="items"></slot></div>
```

¿Por qué? Necesitamos proyectar el `<ul>` en algún slot para que Lit no se queje, pero no queremos mostrar la lista original debajo del carrusel. Está oculto visualmente pero sigue en el árbol accesible si el lector de pantalla lo solicita.

Alternativa: no usar slot, solo leer del light DOM vía `querySelector`. Discutible. Con slot declaramos intención y el desarrollador que usa el componente ve a dónde va su contenido.

## Lo que todavía falta

- Accesibilidad más fina: roles ARIA, navegación por teclado, focus. → paso 5.
- Autoplay. → paso 6.
- Tests. → paso 7.
- Empaquetar y publicar. → paso 8.

---

Workshop: [https://www.youtube.com/watch?v=VAhQRA9NurA](https://www.youtube.com/watch?v=VAhQRA9NurA)
