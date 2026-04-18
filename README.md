# Paso 2 — Configurable por atributos

En paso1 el componente tenía las imágenes hardcodeadas. Aquí lo hacemos **configurable**: las imágenes se pasan al componente desde fuera.

## Cambios respecto a paso1

- Nueva propiedad `imagePath` (atributo `image-path`): ruta base donde viven las imágenes.
- Nueva propiedad `images` (atributo `images`): array de nombres de fichero.
- Se añade el getter `numImages` derivado.
- El método `#src(index)` compone la URL combinando `imagePath` + nombre.
- Se añade un estado vacío (`No images`) cuando no se pasan imágenes.

## Uso

```html
<simple-carousel
  image-path="./images/"
  images='["1.jpg","2.webp","3.webp","4.jpg","5.webp","6.webp"]'
></simple-carousel>
```

## ⚠️ El mismo problema sigue ahí (y empeora)

Mira el HTML renderizado en el DOM. El atributo `images` es un JSON stringificado. Esto significa:

1. **Sin JS, no hay nada.** Si el navegador desactiva JavaScript o el bundle aún no ha cargado, el usuario ve vacío. Ya no es HTML, es una instrucción para un programa.
2. **Buscadores:** el crawler ve `<simple-carousel>` y un atributo con JSON. No hay `<img>` en el HTML hasta que JS lo renderice dentro del Shadow DOM.
3. **Accesibilidad:** los lectores de pantalla leen el DOM real. Si no pueden atravesar el shadow root o JS tarda, no hay contenido accesible.
4. **Copy-paste imposible:** no puedes arrastrar una imagen del carrusel a otro sitio, ni abrirla en nueva pestaña desde el HTML plano.

Es decir: hemos mejorado la reutilización del componente (configurable), pero **hemos empeorado la indexabilidad y la resiliencia**. El contenido depende 100% de JS.

## Ejercicio opcional

- Convierte `imagePath` en un atributo que acepte rutas relativas y absolutas.
- ¿Qué pasa si `images` tiene sólo una imagen? ¿Y cero? ¿Y 50?

En el siguiente paso empezamos a usar `<slot>` para que el consumidor inyecte contenido **real** dentro del componente.

---

Workshop: [https://www.youtube.com/watch?v=VAhQRA9NurA](https://www.youtube.com/watch?v=VAhQRA9NurA)
