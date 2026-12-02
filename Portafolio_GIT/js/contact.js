import { renderNavbar } from './components/navbar.js';
import { renderFooter } from './components/footer.js';
import { initAmbientBackground } from './components/ambient-background.js';
import { initReveal } from './utils/animation.js';
import { qs } from './utils/dom.js';
import { prepareContactForm, hasConfiguredAccessKey } from './services/web3forms-service.js';

await Promise.all([renderNavbar(), renderFooter()]);
initAmbientBackground();

const form = qs('#contact-form');
const note = qs('#form-note');

if (form) {
  prepareContactForm(form);

  const params = new URLSearchParams(window.location.search);
  if (params.get('sent') === '1') {
    note.textContent = 'Mensaje enviado correctamente. Gracias por escribir.';
    note.classList.add('form-note--success');

    const cleanUrl = new URL(window.location.href);
    cleanUrl.searchParams.delete('sent');
    window.history.replaceState({}, '', cleanUrl);
  }

  if (!hasConfiguredAccessKey()) {
    note.textContent = 'Configura tu Access Key de Web3Forms antes de publicar el formulario.';
    note.classList.add('form-note--error');
  }

  form.addEventListener('submit', event => {
    const captcha = form.querySelector('textarea[name="h-captcha-response"]');

    if (!captcha?.value) {
      event.preventDefault();
      note.textContent = 'Completa el captcha antes de enviar el mensaje.';
      note.classList.remove('form-note--success');
      note.classList.add('form-note--error');
      return;
    }

    if (!hasConfiguredAccessKey()) {
      event.preventDefault();
      note.textContent = 'Configura tu Access Key de Web3Forms antes de enviar el formulario.';
      note.classList.remove('form-note--success');
      note.classList.add('form-note--error');
      return;
    }

    // Native HTML POST: no fetch(), so the browser does not perform a CORS preflight.
    // Update replyto with the current visitor email immediately before submitting.
    const replyTo = form.querySelector('input[name="replyto"]');
    if (replyTo) replyTo.value = form.elements.email.value.trim();

    note.textContent = 'Enviando...';
    note.classList.remove('form-note--success', 'form-note--error');
  });
}

initReveal();
