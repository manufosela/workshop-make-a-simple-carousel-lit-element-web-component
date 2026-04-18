import { LitElement, html } from "lit-element";
import { wcNameStyles } from "./simple-carousel-style";

/**
 * `simple-carousel`
 * SimpleCarousel
 *
 * @customElement simple-carousel
 * @litElement
 * @demo demo/index.html
 */

export class SimpleCarousel extends LitElement {
  static get is() {
    return "simple-carousel";
  }

  static get properties() {
    return {
      /**
       * Number of images of the carousel
       * @property
       * @type { Number }
       */
      numImages: {
        type: Number,
        attribute: false
      },
      /**
       * Current Image Description
       * @property
       * @type { String }
       */
      currentImage: {
        type: String,
        attribute: false
      },
      /**
       * Current Image Description
       * @property
       * @type { String }
       */
      currentDescription: {
        type: String,
        attribute: false
      },
      /**
       * Second delay to play images
       * @property
       * @type { Number }
       */
      secondsDelay: {
        type: Number,
        attribute: 'seconds-delay'
      }
    };
  }

  static get styles() {
    return [wcNameStyles];
  }

  constructor() {
    super();
    this.currentIndex = 0;
    this.left = null
    this.right = null;
    this.carouselData = [];
    this.currentImage = '';
    this.currentDescription = '';

    this.secondsDelay = 0;
    this.interval = null;

    this._goToLeft = this._goToLeft.bind(this);
    this._goToRight = this._goToRight.bind(this);
  }


  getCarouselData() {
    const carouselDataHTML = [...this.querySelectorAll('ul[slot="images-data"] li')];
    if (carouselDataHTML.length) {
      carouselDataHTML.forEach((el) => {
        const imgHTML = el.querySelector('[name="imagen"]');
        const descHTML = el.querySelector('[name="description"]');
        this.carouselData.push({
          image: imgHTML.src,
          description: descHTML.textContent,
        });
      });

      this.numImages = this.carouselData.length;
      this.currentImage = this.carouselData[this.currentIndex].image;
      this.currentDescription = this.carouselData[this.currentIndex].description;
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this.getCarouselData();

    document.addEventListener('next-right-image', this._goToRight);
    document.addEventListener('next-left-image', this._goToLeft);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('next-right-image', this._goToRight);
    document.removeEventListener('next-left-image', this._goToLeft);
  }

  firstUpdated() {
    super.firstUpdated();
    this.arrowLeft = this.shadowRoot.querySelector('.arrow-left');
    this.arrowRight = this.shadowRoot.querySelector('.arrow-right');
    this.imgCarousel = this.shadowRoot.querySelector('img');

    this.arrowLeft.addEventListener('click', this._goToLeft);
    this.arrowRight.addEventListener('click', this._goToRight);

    this.onkeydown = (e) => {
      if (e.key === 'Enter' && document.activeElement) {
        document.activeElement.click();
      }
    };

    if (this.secondsDelay > 0) {
      this.toggleAutoPlay();
    }
  }

  getArrowLeftImageIndex() {
    this.currentIndex = this.currentIndex === 0 ? this.numImages - 1 : this.currentIndex - 1;
  };
  getArrowRightImageIndex() {
    this.currentIndex = (this.currentIndex + 1) % this.numImages;
  };

  deactivateIndicator() {
    const indicator = this.shadowRoot.querySelector(`button[data-position="${this.currentIndex}"]`);
    indicator.classList.remove('active');
  }

  activateIndicator() {
    const indicator = this.shadowRoot.querySelector(`button[data-position="${this.currentIndex}"]`);
    indicator.classList.add('active');
  };

  _goToLeft(e) {
    this.deactivateIndicator();
    this.getArrowLeftImageIndex();
    this.activateIndicator();
    this.currentImage = this.carouselData[this.currentIndex].image;
    this.currentDescription = this.carouselData[this.currentIndex].description;
  };

  _goToRight(e) {
    this.deactivateIndicator();
    this.getArrowRightImageIndex();
    this.activateIndicator();
    this.currentImage = this.carouselData[this.currentIndex].image;
    this.currentDescription = this.carouselData[this.currentIndex].description;
  }

  goTo(e) {
    this.deactivateIndicator();
    this.currentIndex = Number(e.target.dataset.position);
    this.activateIndicator();
    this.currentImage = this.carouselData[this.currentIndex].image;
    this.currentDescription = this.carouselData[this.currentIndex].description;
  }

  toggleAutoPlay() {
    if (this.secondsDelay === 0) {
      return;
    }
    const control = this.shadowRoot.querySelector('#control').classList
    if (Array.from(control).includes('play')) {
      control.remove('play')
      control.add('stop');
      this.interval = setInterval(this._goToRight, this.secondsDelay * 1000);
    } else {
      control.add('play')
      control.remove('stop');
      clearInterval(this.interval);
    }
  }

  _circleSpan() {
    const dotsHTML = this.carouselData.map((grp, index)=> {
      return html`<button data-position="${index}" tabindex="0" @click="${this.goTo}" class="${(index===0) ? 'active': ''}"></button>`;
    });
    return dotsHTML;
  }

  render() {
    return html`
      <div class="carousel" role="region" aria-roledescription="carousel" aria-label="Image carousel">
        <div class="arrow-left">
          <button tabindex="0" class="arrow" aria-label="Previous image">&#x2039;</button>
        </div>
        <img src="${this.currentImage}" alt="${this.currentDescription}">
        <div class="arrow-right">
          <button tabindex="0" class="arrow" aria-label="Next image">&#x203A;</button>
        </div>
        <nav class="controls" aria-label="Playback controls">
        ${this.secondsDelay > 0 ? html`
          <button class="control" tabindex="0" aria-label="Toggle autoplay" @click="${this.toggleAutoPlay}">
            <div id="control" class="play" aria-hidden="true"></div>
          </button>
        ` : ''}
        </nav>
        <nav class="indicators" aria-label="Choose image">
          ${this._circleSpan()}
        </nav>
      </div>
      <div class="description">
        ${this.currentDescription}
      </div>
    `;
  }
}