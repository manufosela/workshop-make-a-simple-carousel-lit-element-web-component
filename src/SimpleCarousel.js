import { LitElement, html } from 'lit';
import { simpleCarouselStyles } from './simple-carousel-styles.js';

const IMAGES = [
  './images/1.jpg',
  './images/2.webp',
  './images/3.webp',
  './images/4.jpg',
  './images/5.webp',
  './images/6.webp',
];

export class SimpleCarousel extends LitElement {
  static styles = simpleCarouselStyles;

  static properties = {
    currentIndex: { state: true },
  };

  constructor() {
    super();
    this.currentIndex = 0;
  }

  #show(index) {
    this.currentIndex = (index + IMAGES.length) % IMAGES.length;
  }

  render() {
    return html`
      <div class="carousel">
        <div class="arrow-left" @click=${() => this.#show(this.currentIndex - 1)}>
          <span class="arrow">&#x2039;</span>
        </div>
        <img src=${IMAGES[this.currentIndex]} alt="Carousel Image" />
        <div class="arrow-right" @click=${() => this.#show(this.currentIndex + 1)}>
          <span class="arrow">&#x203A;</span>
        </div>
        <div class="indicators">
          ${IMAGES.map(
            (_, i) => html`
              <span
                class=${i === this.currentIndex ? 'active' : ''}
                @click=${() => this.#show(i)}
              ></span>
            `
          )}
        </div>
      </div>
    `;
  }
}
