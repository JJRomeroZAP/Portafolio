const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

// Web3Forms Access Key is intentionally public in the browser.
// Replace the placeholder with the Access Key from your Web3Forms dashboard.
const WEB3FORMS_ACCESS_KEY = '2e58d207-e819-4398-abac-92fcbaca8930';

function getSuccessRedirect() {
  const url = new URL('contact.html', window.location.href);
  url.searchParams.set('sent', '1');
  return url.href;
}

export function prepareContactForm(form) {
  if (!form) throw new Error('No se encontró el formulario de contacto.');

  form.method = 'POST';
  form.action = WEB3FORMS_ENDPOINT;

  setHiddenField(form, 'access_key', WEB3FORMS_ACCESS_KEY);
  setHiddenField(form, 'subject', 'Nuevo mensaje desde el portafolio de Jesús Romero');
  setHiddenField(form, 'from_name', 'Portafolio Jesús Romero');
  setHiddenField(form, 'replyto', form.elements.email?.value || '');
  setHiddenField(form, 'redirect', getSuccessRedirect());

  // Web3Forms recommends this optional hidden honeypot in addition to hCaptcha.
  let botcheck = form.querySelector('input[name="botcheck"]');
  if (!botcheck) {
    botcheck = document.createElement('input');
    botcheck.type = 'checkbox';
    botcheck.name = 'botcheck';
    botcheck.tabIndex = -1;
    botcheck.autocomplete = 'off';
    botcheck.style.display = 'none';
    form.appendChild(botcheck);
  }

  return form;
}

function setHiddenField(form, name, value) {
  let field = form.querySelector(`input[name="${name}"]`);

  if (!field) {
    field = document.createElement('input');
    field.type = 'hidden';
    field.name = name;
    form.appendChild(field);
  }

  field.value = value;
}

export function hasConfiguredAccessKey() {
  return Boolean(
    WEB3FORMS_ACCESS_KEY &&
    WEB3FORMS_ACCESS_KEY !== '2e58d207-e819-4398-abac-92fcbaca8930'
  );
}
