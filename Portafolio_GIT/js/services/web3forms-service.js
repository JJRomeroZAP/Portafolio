const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

// Web3Forms Access Key.
// It is intentionally kept client-side: Web3Forms documents this key as public,
// not as a secret API credential. Replace the placeholder with your real key.
const WEB3FORMS_ACCESS_KEY = '2e58d207-e819-4398-abac-92fcbaca8930';

export async function submitContactForm(form) {
  if (WEB3FORMS_ACCESS_KEY.startsWith('REPLACE_')) {
    throw new Error('Falta configurar la Access Key de Web3Forms.');
  }

  const formData = new FormData(form);
  const email = String(formData.get('email') || '').trim();

  formData.set('access_key', WEB3FORMS_ACCESS_KEY);
  formData.set('subject', 'Nuevo mensaje desde el portafolio de Jesús Romero');
  formData.set('from_name', 'Portafolio Jesús Romero');
  formData.set('replyto', email);

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify(Object.fromEntries(formData))
  });

  let result = null;
  try {
    result = await response.json();
  } catch {
    throw new Error('Web3Forms devolvió una respuesta no válida.');
  }

  if (!response.ok || !result?.success) {
    throw new Error(result?.message || 'No fue posible enviar el formulario.');
  }

  return result;
}
