# Paso 3 — Primer `<slot>`: descripciones desde fuera

En paso2 todo el contenido (imágenes) venía por atributos serializados. Aquí damos un paso intermedio: las **descripciones** las pone el consumidor como HTML real, dentro de un `<slot>`.

## Cambios respecto a paso2

- El consumidor añade un `<ul slot="descriptions">` dentro del `<simple-carousel>`.
- El componente lee ese contenido con `querySelectorAll` en `connectedCallback()`.
- Nueva propiedad interna `descriptions` (array).
- El texto de la descripción actual se muestra debajo del carrusel y también alimenta el `alt` de la imagen.

## Uso

```html
<simple-carousel
  image-path="./images/"
  images='["1.jpg","2.webp","3.webp"]'
>
  <ul slot="descriptions">
    <li>Descripción de la foto 1</li>
    <li>Descripción de la foto 2</li>
    <li>Descripción de la foto 3</li>
  </ul>
</simple-carousel>
```

## Lo que ganamos

- El texto de las descripciones **existe en el HTML del documento**, en el light DOM.
- Un crawler o un lector de pantalla que no atraviese el shadow root **aún así** ve las descripciones en el DOM principal.
- El consumidor ya no tiene que pasar datos como strings JSON.

## Lo que aún falta

- Las **imágenes** siguen llegando por atributo JSON. Si JS no ejecuta, siguen sin aparecer.
- Descripciones e imágenes viven en estructuras separadas (un array y una `<ul>`); mantenerlas sincronizadas es frágil.

En el paso 4 damos el salto definitivo: **todo** por slot, imágenes y descripciones agrupadas en el DOM.

---

Workshop: [https://www.youtube.com/watch?v=VAhQRA9NurA](https://www.youtube.com/watch?v=VAhQRA9NurA)
