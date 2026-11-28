import { initAmbientBackground } from './components/ambient-background.js';

initAmbientBackground();

document.querySelectorAll('.welcome-link').forEach(link => {
  link.addEventListener('click', () => {
    document.body.classList.add('is-leaving');
  });
});
