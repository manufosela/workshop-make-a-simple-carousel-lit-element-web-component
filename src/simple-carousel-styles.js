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
  }

  .carousel > img {
    width: 100%;
    height: 450px;
    border-radius: 4px;
    object-fit: cover;
  }

  .arrow {
    font-size: 51px;
    font-weight: bold;
    border-radius: 50%;
    width: 50px;
    height: 65px;
    color: #ccc;
    text-align: center;
    display: inline-block;
    transition: all 0.3s ease;
    background: rgba(255, 255, 255, 0.1);
  }

  .arrow:hover {
    color: #121212;
    background: white;
    cursor: pointer;
  }

  .arrow-left,
  .arrow-right {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    font-size: 4rem;
  }

  .arrow-left {
    left: 5px;
  }

  .arrow-right {
    right: 5px;
  }

  .indicators {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    bottom: 1rem;
  }

  .indicators > span {
    display: inline-block;
    border-radius: 50%;
    width: 18px;
    height: 18px;
    background: rgba(255, 255, 255, 0.6);
    margin: 0 3px;
    cursor: pointer;
  }

  .indicators > span.active {
    background: #4fc355;
  }

  .description {
    max-width: 600px;
    margin: 1rem auto;
    text-align: center;
    font-size: 1.1rem;
    color: inherit;
  }
`;
