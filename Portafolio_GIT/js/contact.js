import { renderNavbar } from './components/navbar.js';
import { renderFooter } from './components/footer.js';
import { initAmbientBackground } from './components/ambient-background.js';
import { initReveal } from './utils/animation.js';
import { qs } from './utils/dom.js';

await Promise.all([renderNavbar(), renderFooter()]);
initAmbientBackground();

qs('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  qs('#form-note').textContent = 'Demo: el formulario está listo para conectarse a un servicio/API de envío.';
  event.target.reset();
});
initReveal();
