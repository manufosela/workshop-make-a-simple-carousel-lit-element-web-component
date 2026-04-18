const images = [
  './images/1.jpg',
  './images/2.webp',
  './images/3.webp',
  './images/4.jpg',
  './images/5.webp',
  './images/6.webp',
];

const imgEl = document.querySelector('.carousel img');
const arrowLeft = document.querySelector('.arrow-left');
const arrowRight = document.querySelector('.arrow-right');
const indicators = document.querySelectorAll('.indicators > span');

let currentIndex = 0;

const show = (index) => {
  indicators[currentIndex].classList.remove('active');
  currentIndex = (index + images.length) % images.length;
  imgEl.src = images[currentIndex];
  indicators[currentIndex].classList.add('active');
};

arrowLeft.addEventListener('click', () => show(currentIndex - 1));
arrowRight.addEventListener('click', () => show(currentIndex + 1));

indicators.forEach((dot, i) => {
  dot.addEventListener('click', () => show(i));
});
