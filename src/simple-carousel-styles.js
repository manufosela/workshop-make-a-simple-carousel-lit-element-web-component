import { css } from 'lit';

export const simpleCarouselStyles = css`
  :host {
    display: block;
  }

  .carousel {
    position: relative;
    display: block;
    width: 600px;
    margin: 5% auto 0;
    outline: none;
  }

  .carousel:focus-visible {
    outline: 3px solid #4fc355;
    outline-offset: 4px;
    border-radius: 6px;
  }

  .carousel > img {
    width: 100%;
    height: 450px;
    border-radius: 4px;
    object-fit: cover;
    display: block;
  }

  .arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    font-size: 3rem;
    font-weight: bold;
    line-height: 1;
    width: 50px;
    height: 65px;
    border: none;
    border-radius: 50%;
    color: #ccc;
    background: rgba(0, 0, 0, 0.35);
    cursor: pointer;
    transition: background 0.2s ease, color 0.2s ease;
  }

  .arrow:hover,
  .arrow:focus-visible {
    color: #121212;
    background: white;
    outline: none;
  }

  .arrow:focus-visible {
    box-shadow: 0 0 0 3px #4fc355;
  }

  .arrow-left {
    left: 8px;
  }

  .arrow-right {
    right: 8px;
  }

  .indicators {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    bottom: 1rem;
    display: flex;
    gap: 6px;
  }

  .indicators > button {
    border: none;
    padding: 0;
    border-radius: 50%;
    width: 18px;
    height: 18px;
    background: rgba(255, 255, 255, 0.6);
    cursor: pointer;
  }

  .indicators > button.active {
    background: #4fc355;
  }

  .indicators > button:focus-visible {
    outline: 3px solid #4fc355;
    outline-offset: 2px;
  }

  .description {
    max-width: 600px;
    margin: 1rem auto;
    text-align: center;
    font-size: 1.1rem;
    color: inherit;
  }

  .control {
    position: absolute;
    left: 1rem;
    bottom: 1rem;
    width: 28px;
    height: 28px;
    border: none;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.8);
    cursor: pointer;
    padding: 0;
    display: grid;
    place-items: center;
  }

  .control:focus-visible {
    outline: 3px solid #4fc355;
    outline-offset: 2px;
  }

  .control.play::before {
    content: '';
    width: 0;
    height: 0;
    border-top: 6px solid transparent;
    border-bottom: 6px solid transparent;
    border-left: 10px solid #222;
    margin-left: 2px;
  }

  .control.stop::before {
    content: '';
    width: 10px;
    height: 10px;
    background: #222;
    border-radius: 1px;
  }
`;
