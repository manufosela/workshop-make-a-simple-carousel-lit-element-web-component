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
    this.addEventListener('keydown', this.#onKeydown);
  }

  disconnectedCallback() {
    this.removeEventListener('keydown', this.#onKeydown);
    super.disconnectedCallback();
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

  #onKeydown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      this.#show(this.currentIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      this.#show(this.currentIndex + 1);
    }
  };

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
      <section
        class="carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label="Image carousel"
        tabindex="0"
      >
        <button
          class="arrow arrow-left"
          type="button"
          aria-label="Previous image"
          @click=${() => this.#show(this.currentIndex - 1)}
        >
          &#x2039;
        </button>
        <img
          src=${current.src}
          alt=${current.description}
          aria-live="polite"
        />
        <button
          class="arrow arrow-right"
          type="button"
          aria-label="Next image"
          @click=${() => this.#show(this.currentIndex + 1)}
        >
          &#x203A;
        </button>
        <div
          class="indicators"
          role="tablist"
          aria-label="Choose image"
        >
          ${this.items.map(
            (_, i) => html`
              <button
                type="button"
                role="tab"
                aria-label=${`Image ${i + 1} of ${this.numImages}`}
                aria-selected=${i === this.currentIndex}
                class=${i === this.currentIndex ? 'active' : ''}
                @click=${() => this.#show(i)}
              ></button>
            `
          )}
        </div>
      </section>
      <p class="description" aria-live="polite">${current.description}</p>
      <div hidden><slot name="items"></slot></div>
    `;
  }
}
