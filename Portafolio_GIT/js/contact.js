import { renderNavbar } from './components/navbar.js';
import { renderFooter } from './components/footer.js';
import { initAmbientBackground } from './components/ambient-background.js';
import { initReveal } from './utils/animation.js';
import { qs } from './utils/dom.js';
import { submitContactForm } from './services/web3forms-service.js';

await Promise.all([renderNavbar(), renderFooter()]);
initAmbientBackground();
initOptionalContactArt();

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

  const firstName = form.querySelector('[name="first_name"]')?.value?.trim() || '';
  const lastName = form.querySelector('[name="last_name"]')?.value?.trim() || '';
  const nameField = form.querySelector('[name="name"]');

  // Web3Forms recibe un único campo `name`. Se conserva la UI de First/Last name.
  if (!nameField) {
    const hiddenName = document.createElement('input');
    hiddenName.type = 'hidden';
    hiddenName.name = 'name';
    hiddenName.value = [firstName, lastName].filter(Boolean).join(' ');
    form.appendChild(hiddenName);
  } else {
    nameField.value = [firstName, lastName].filter(Boolean).join(' ');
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

async function initOptionalContactArt() {
  const container = qs('#contact-art');
  if (!container) return;

  try {
    const response = await fetch('./data/site.json', { cache: 'no-store' });
    if (!response.ok) return;

    const site = await response.json();
    const imageUrl = site?.media?.contactArtUrl?.trim();
    if (!imageUrl) return;

    const image = document.createElement('img');
    image.src = imageUrl;
    image.alt = 'Imagen de contacto';
    image.loading = 'lazy';
    container.replaceChildren(image);
    container.hidden = false;
  } catch (error) {
    console.warn('No se pudo cargar la imagen opcional de contacto.', error);
  }
}

initReveal();
