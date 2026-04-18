import { html, fixture, expect, oneEvent, aTimeout } from '@open-wc/testing';
import '../simple-carousel.js';

const sampleItems = html`
  <ul slot="items">
    <li><img src="a.jpg" alt="Alpha" /></li>
    <li><img src="b.jpg" alt="Bravo" /></li>
    <li><img src="c.jpg" alt="Charlie" /></li>
  </ul>
`;

describe('<simple-carousel>', () => {
  it('renders the first item on mount', async () => {
    const el = await fixture(html`
      <simple-carousel>${sampleItems}</simple-carousel>
    `);
    const img = el.shadowRoot.querySelector('img');
    expect(img.getAttribute('src')).to.equal('a.jpg');
    expect(img.getAttribute('alt')).to.equal('Alpha');
  });

  it('exposes the projected <ul> in the light DOM (indexable)', async () => {
    const el = await fixture(html`
      <simple-carousel>${sampleItems}</simple-carousel>
    `);
    const lis = el.querySelectorAll('ul[slot="items"] > li');
    expect(lis).to.have.lengthOf(3);
    expect(lis[0].querySelector('img').getAttribute('alt')).to.equal('Alpha');
  });

  it('advances with the right arrow', async () => {
    const el = await fixture(html`
      <simple-carousel>${sampleItems}</simple-carousel>
    `);
    el.shadowRoot.querySelector('.arrow-right').click();
    await el.updateComplete;
    expect(el.currentIndex).to.equal(1);
    expect(el.shadowRoot.querySelector('img').getAttribute('alt')).to.equal('Bravo');
  });

  it('wraps around when going left from the first item', async () => {
    const el = await fixture(html`
      <simple-carousel>${sampleItems}</simple-carousel>
    `);
    el.shadowRoot.querySelector('.arrow-left').click();
    await el.updateComplete;
    expect(el.currentIndex).to.equal(2);
    expect(el.shadowRoot.querySelector('img').getAttribute('alt')).to.equal('Charlie');
  });

  it('jumps to a specific item via indicator', async () => {
    const el = await fixture(html`
      <simple-carousel>${sampleItems}</simple-carousel>
    `);
    const indicators = el.shadowRoot.querySelectorAll('.indicators > button');
    indicators[2].click();
    await el.updateComplete;
    expect(el.currentIndex).to.equal(2);
    expect(indicators[2].getAttribute('aria-selected')).to.equal('true');
  });

  it('reacts to ArrowRight / ArrowLeft keys on the section', async () => {
    const el = await fixture(html`
      <simple-carousel>${sampleItems}</simple-carousel>
    `);
    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await el.updateComplete;
    expect(el.currentIndex).to.equal(1);

    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    await el.updateComplete;
    expect(el.currentIndex).to.equal(0);
  });

  it('does not render the play button when seconds-delay is 0', async () => {
    const el = await fixture(html`
      <simple-carousel>${sampleItems}</simple-carousel>
    `);
    expect(el.shadowRoot.querySelector('.control')).to.be.null;
  });

  it('auto-advances when seconds-delay is set', async () => {
    const el = await fixture(html`
      <simple-carousel seconds-delay="0.1">${sampleItems}</simple-carousel>
    `);
    expect(el.playing).to.be.true;
    await aTimeout(250);
    expect(el.currentIndex).to.be.greaterThan(0);
  });

  it('pauses autoplay when the control is clicked', async () => {
    const el = await fixture(html`
      <simple-carousel seconds-delay="0.1">${sampleItems}</simple-carousel>
    `);
    el.shadowRoot.querySelector('.control').click();
    await el.updateComplete;
    expect(el.playing).to.be.false;
    const indexAtPause = el.currentIndex;
    await aTimeout(250);
    expect(el.currentIndex).to.equal(indexAtPause);
  });

  it('has a carousel region with an accessible name', async () => {
    const el = await fixture(html`
      <simple-carousel>${sampleItems}</simple-carousel>
    `);
    const region = el.shadowRoot.querySelector('[role="region"]');
    expect(region).to.not.be.null;
    expect(region.getAttribute('aria-roledescription')).to.equal('carousel');
    expect(region.getAttribute('aria-label')).to.equal('Image carousel');
  });

  it('is accessible', async () => {
    const el = await fixture(html`
      <simple-carousel>${sampleItems}</simple-carousel>
    `);
    await expect(el).to.be.accessible();
  });
});
