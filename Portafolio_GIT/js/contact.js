import { renderNavbar } from './components/navbar.js';
import { renderFooter } from './components/footer.js';
import { initAmbientBackground } from './components/ambient-background.js';
import { initReveal } from './utils/animation.js';
import { qs } from './utils/dom.js';
import { submitContactForm } from './services/web3forms-service.js';

await Promise.all([renderNavbar(), renderFooter()]);
initAmbientBackground();

const form = qs('#contact-form');
const note = qs('#form-note');
const submitButton = form?.querySelector('button[type="submit"]');

form?.addEventListener('submit', async event => {
  event.preventDefault();

  const captchaResponse = form.querySelector('textarea[name="h-captcha-response"]')?.value?.trim();

  if (!captchaResponse) {
    note.textContent = 'Completa el captcha antes de enviar el mensaje.';
    note.dataset.state = 'error';
    return;
  }

  if (submitButton) {
    submitButton.disabled = true;
    submitButton.setAttribute('aria-busy', 'true');
  }

  note.textContent = 'Enviando mensaje…';
  note.dataset.state = 'loading';

  try {
    await submitContactForm(form);

    note.textContent = 'Mensaje enviado correctamente. Gracias por escribir.';
    note.dataset.state = 'success';
    form.reset();

    // hCaptcha se reinicia después de un envío exitoso.
    if (window.hcaptcha) {
      window.hcaptcha.reset();
    }
  } catch (error) {
    note.textContent = error instanceof Error
      ? error.message
      : 'No fue posible enviar el mensaje. Inténtalo nuevamente.';
    note.dataset.state = 'error';
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.removeAttribute('aria-busy');
    }
  }
});

initReveal();
