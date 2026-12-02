const slides = Array.from(document.querySelectorAll('#criativos figure'));
const controls = document.querySelector('.controls');
const counter = document.querySelector('#counter');
let activeSlide = 0;

function showSlide(index) {
  activeSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, position) => {
    slide.hidden = position !== activeSlide;
  });
  counter.textContent = `${activeSlide + 1} de ${slides.length}`;
}

controls.querySelectorAll('[data-step]').forEach((button) => {
  button.addEventListener('click', () => {
    showSlide(activeSlide + Number(button.dataset.step));
  });
});
showSlide(0);
controls.hidden = false;

const offerStrip = document.querySelector('.offer-strip');
const offerTrack = offerStrip.querySelector('.offer-track');
const offerToggle = offerStrip.querySelector('.offer-toggle');
const repeatedOffers = offerTrack.firstElementChild.cloneNode(true);
repeatedOffers.setAttribute('aria-hidden', 'true');
offerTrack.append(repeatedOffers);
offerStrip.dataset.motion = 'playing';
offerToggle.hidden = false;

offerToggle.addEventListener('click', () => {
  const pause = offerStrip.dataset.motion === 'playing';
  offerStrip.dataset.motion = pause ? 'paused' : 'playing';
  offerToggle.textContent = pause ? 'Retomar faixa' : 'Pausar faixa';
});
