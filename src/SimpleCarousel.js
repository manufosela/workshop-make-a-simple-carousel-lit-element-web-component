import { LitElement, html } from 'lit';
import { simpleCarouselStyles } from './simple-carousel-styles.js';

export class SimpleCarousel extends LitElement {
  static styles = simpleCarouselStyles;

  static properties = {
    secondsDelay: { type: Number, attribute: 'seconds-delay' },
    items: { state: true },
    currentIndex: { state: true },
    playing: { state: true },
  };

  constructor() {
    super();
    this.secondsDelay = 0;
    this.items = [];
    this.currentIndex = 0;
    this.playing = false;
    this.intervalId = null;
  }

  get numImages() {
    return this.items.length;
  }

  get hasAutoplay() {
    return this.secondsDelay > 0;
  }

  connectedCallback() {
    super.connectedCallback();
    this.#readItems();
    this.addEventListener('keydown', this.#onKeydown);
    if (this.hasAutoplay) {
      this.#play();
    }
  }

  disconnectedCallback() {
    this.removeEventListener('keydown', this.#onKeydown);
    this.#stop();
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

  #play() {
    if (!this.hasAutoplay || this.intervalId) return;
    this.intervalId = setInterval(
      () => this.#show(this.currentIndex + 1),
      this.secondsDelay * 1000
    );
    this.playing = true;
  }

  #stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.playing = false;
  }

  #toggle() {
    if (this.playing) {
      this.#stop();
    } else {
      this.#play();
    }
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
        ${this.hasAutoplay
          ? html`
              <button
                class="control ${this.playing ? 'stop' : 'play'}"
                type="button"
                aria-label=${this.playing ? 'Pause autoplay' : 'Start autoplay'}
                aria-pressed=${this.playing}
                @click=${() => this.#toggle()}
              ></button>
            `
          : ''}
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
