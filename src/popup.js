'use strict';
let currentRate = 192;
const bitrateButtons = [...document.querySelectorAll('[data-rate]')];
for (const button of bitrateButtons) {
  button.addEventListener('click', function () {
    currentRate = Number(this.dataset.rate);
    bitrateButtons.forEach(candidate => { candidate.classList.toggle('active', candidate === this); candidate.setAttribute('aria-pressed', String(candidate === this)); });
    document.querySelector('.night-note').textContent = `${currentRate} kbps selected.`;
  });
}
document.querySelector('[data-demo-primary]').addEventListener('click', function () {
  document.querySelector('.night-note').textContent = `Preview: AAC audio in M4A, ${currentRate} kbps, stereo. Audio processing is disabled in this demo.`;
});
