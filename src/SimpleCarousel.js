import { LitElement, html } from 'lit';
import { simpleCarouselStyles } from './simple-carousel-styles.js';

export class SimpleCarousel extends LitElement {
  static styles = simpleCarouselStyles;

  static properties = {
    items: { state: true },
    currentIndex: { state: true },
  };

  constructor() {
    super();
    this.items = [];
    this.currentIndex = 0;
  }

  get numImages() {
    return this.items.length;
  }

  connectedCallback() {
    super.connectedCallback();
    this.#readItems();
  }

  #readItems() {
    const lis = this.querySelectorAll('ul[slot="items"] > li');
    this.items = Array.from(lis, (li) => {
      const img = li.querySelector('img');
      return {
        src: img?.getAttribute('src') ?? '',
        description: (img?.getAttribute('alt') ?? li.textContent).trim(),
      };
    });
  }

  #show(index) {
    if (this.numImages === 0) return;
    this.currentIndex = (index + this.numImages) % this.numImages;
  }

  render() {
    if (this.numImages === 0) {
      return html`<p>No images</p>`;
    }
    const current = this.items[this.currentIndex];
    return html`
      <div class="carousel">
        <div class="arrow-left" @click=${() => this.#show(this.currentIndex - 1)}>
          <span class="arrow">&#x2039;</span>
        </div>
        <img src=${current.src} alt=${current.description} />
        <div class="arrow-right" @click=${() => this.#show(this.currentIndex + 1)}>
          <span class="arrow">&#x203A;</span>
        </div>
        <div class="indicators">
          ${this.items.map(
            (_, i) => html`
              <span
                class=${i === this.currentIndex ? 'active' : ''}
                @click=${() => this.#show(i)}
              ></span>
            `
          )}
        </div>
      </div>
      <p class="description">${current.description}</p>
      <div hidden><slot name="items"></slot></div>
    `;
  }
}
