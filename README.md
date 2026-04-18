# Paso 0 — Carrusel en Vanilla JS

Punto de partida del workshop. Un carrusel clásico hecho con HTML, CSS y JavaScript sin dependencias, sin build, sin framework.

## Qué hay aquí

- `index.html` — estructura del carrusel.
- `styles.css` — estilos.
- `carousel.js` — navegación (flechas e indicadores).
- `images/` — imágenes del carrusel.

## Cómo ejecutarlo

Necesitas un servidor estático local (no vale abrir el fichero con `file://` por las restricciones de carga de recursos).

Con Python:

```bash
python3 -m http.server 8081
```

O con Node (sin instalar nada):

```bash
npx serve .
# o
npx http-server . -p 8081
```

Abre `http://localhost:8081` en el navegador.

## Lo que vamos a mejorar a partir de aquí

Este carrusel funciona, pero:

- No es reutilizable: todo está atado al DOM global.
- Los estilos pueden chocar con los de la página anfitriona.
- No hay encapsulación: cualquier script de la página puede tocar su estado.
- Es difícil componer varios carruseles en la misma página.

En el siguiente paso lo convertimos en un **Web Component** con Lit.

---

Workshop: [https://www.youtube.com/watch?v=VAhQRA9NurA](https://www.youtube.com/watch?v=VAhQRA9NurA)
