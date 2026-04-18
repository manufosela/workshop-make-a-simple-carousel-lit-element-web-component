# Paso 1 — De Vanilla a Web Component con Lit

En el paso anterior teníamos un carrusel en HTML/CSS/JS sin encapsular. Aquí lo convertimos en un **Custom Element** usando [Lit 3](https://lit.dev).

## Cambios respecto a paso0

- Se añade `package.json` con `lit@3` y `@web/dev-server`.
- El HTML del carrusel pasa a vivir dentro del método `render()` del componente.
- El CSS pasa a `src/simple-carousel-styles.js` como un literal `css\`\``.
- La lógica de navegación pasa a ser métodos del componente.
- Todo queda encapsulado en el **Shadow DOM**.

## Estructura

```
.
├── simple-carousel.js           # registra <simple-carousel>
├── src/
│   ├── SimpleCarousel.js        # clase del componente
│   └── simple-carousel-styles.js
├── demo/
│   ├── index.html               # página demo
│   └── images/
├── package.json
└── README.md
```

## Cómo ejecutarlo

```bash
npm install
npm start
```

Abre `http://localhost:8000/demo/` (o lo que abra el dev-server).

## ⚠️ Problema que surge en este paso

Abre las DevTools y mira el panel **Elements**. Verás:

```html
<simple-carousel>
  #shadow-root (open)
    <div class="carousel">
      <img src="./images/1.jpg" alt="Carousel Image">
      ...
```

**Todo el contenido del carrusel vive dentro del Shadow DOM.** Eso significa:

- **Google y otros buscadores no indexan** el contenido (no pueden atravesar shadow roots con facilidad).
- Los lectores de pantalla ven una caja opaca.
- No hay forma de que el consumidor del componente inyecte sus propias imágenes sin tocar la clase.

Aquí es donde se queda mucha gente: "ya tengo mi Web Component, ¡funciona!". Pero nos hemos cargado dos cosas importantes: **SEO y accesibilidad del contenido**.

Los siguientes pasos se dedican a resolverlo.

---

Workshop: [https://www.youtube.com/watch?v=VAhQRA9NurA](https://www.youtube.com/watch?v=VAhQRA9NurA)
