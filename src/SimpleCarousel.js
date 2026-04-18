import { LitElement, html } from 'lit';
import { simpleCarouselStyles } from './simple-carousel-styles.js';

export class SimpleCarousel extends LitElement {
  static styles = simpleCarouselStyles;

  static properties = {
    imagePath: { type: String, attribute: 'image-path' },
    images: { type: Array },
    descriptions: { state: true },
    currentIndex: { state: true },
  };

  constructor() {
    super();
    this.imagePath = '';
    this.images = [];
    this.descriptions = [];
    this.currentIndex = 0;
  }

  get numImages() {
    return this.images.length;
  }

  connectedCallback() {
    super.connectedCallback();
    this.#readDescriptions();
  }

  #readDescriptions() {
    const items = this.querySelectorAll('[slot="descriptions"] li');
    this.descriptions = Array.from(items, (li) => li.textContent.trim());
  }

  #src(index) {
    return `${this.imagePath}${this.images[index]}`;
  }

  #show(index) {
    if (this.numImages === 0) return;
    this.currentIndex = (index + this.numImages) % this.numImages;
  }

  render() {
    if (this.numImages === 0) {
      return html`<p>No images</p>`;
    }
    const currentDescription = this.descriptions[this.currentIndex] ?? '';
    return html`
      <div class="carousel">
        <div class="arrow-left" @click=${() => this.#show(this.currentIndex - 1)}>
          <span class="arrow">&#x2039;</span>
        </div>
        <img src=${this.#src(this.currentIndex)} alt=${currentDescription} />
        <div class="arrow-right" @click=${() => this.#show(this.currentIndex + 1)}>
          <span class="arrow">&#x203A;</span>
        </div>
        <div class="indicators">
          ${this.images.map(
            (_, i) => html`
              <span
                class=${i === this.currentIndex ? 'active' : ''}
                @click=${() => this.#show(i)}
              ></span>
            `
          )}
        </div>
      </div>
      <p class="description">${currentDescription}</p>
      <div hidden><slot name="descriptions"></slot></div>
    `;
  }
}
