# Web3Forms + Cloudflare

## Cambios incluidos

- `contact.html`: agrega hCaptcha gratuito de Web3Forms y su script oficial.
- `js/contact.js`: deja de usar `fetch()` y usa el envío HTML nativo para evitar el preflight CORS que estaba fallando en `workers.dev`.
- `js/services/web3forms-service.js`: nuevo servicio que adapta el formulario a los campos requeridos por Web3Forms (`access_key`, `subject`, `from_name`, `replyto`, `redirect` y `botcheck`).
- `css/contact.css`: estilos para los mensajes de éxito/error del formulario.

## Configuración obligatoria

1. Abre `js/services/web3forms-service.js`.
2. Reemplaza:

```js
const WEB3FORMS_ACCESS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY';
```

por tu Access Key real de Web3Forms.

La Access Key de Web3Forms está diseñada para poder estar en el cliente; no es una contraseña ni una secret key.

## hCaptcha gratuito

El formulario incluye:

```html
<div class="h-captcha" data-captcha="true" data-theme="dark"></div>
```

y el script oficial:

```html
<script src="https://web3forms.com/client/script.js" async defer></script>
```

En el dashboard de Web3Forms debes activar hCaptcha para el formulario.

## Por qué no usamos un Cloudflare Worker como proxy

Web3Forms documenta que su API está pensada para ejecutarse desde el cliente. Las llamadas server-side/proxy requieren una suscripción de pago y que la IP del servidor sea agregada a su safelist. Por eso este proyecto NO hace:

Browser -> Cloudflare Worker -> Web3Forms

En su lugar usa:

Browser -> Web3Forms (HTML POST)

El POST HTML nativo no hace un preflight CORS como el `fetch()` que estaba causando el error.

## Cloudflare

Puedes seguir desplegando el sitio en Cloudflare/Workers. No necesitas añadir un Worker API para el formulario.

Si Web3Forms continúa bloqueando el dominio `*.workers.dev`, Web3Forms indica que ciertos dominios/subdominios gratuitos pueden no ser aprobados. En ese caso, la solución compatible con el plan gratuito es usar un dominio personalizado en Cloudflare y solicitar a Web3Forms la revisión/aprobación del dominio.

## Flujo de éxito

Después de enviar correctamente, Web3Forms redirige a:

`https://TU-DOMINIO/contact.html?sent=1`

El `contact.js` detecta `sent=1`, muestra el mensaje de éxito y limpia el parámetro de la URL.
