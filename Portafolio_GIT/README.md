# Jesús Romero — Portfolio

Portafolio artístico construido con **HTML5 + CSS3 + JavaScript Vanilla ES Modules + JSON**.

## Dirección visual

La interfaz conserva la estructura del wireframe: bienvenida/header, galería filtrable, proyecto, About, Contacto, Colaboradores y Footer. Usa Quicksand y una paleta basada en blanco, negro, gris, amarillo y azul.

Las piezas de referencia se traducen a:
- protagonismo de artwork y composición editorial;
- navegación mínima;
- personalidad de character artist;
- movimiento ambiental sutil;
- filtros de galería y transiciones suaves.

> Los valores HEX incluidos son una aproximación visual de la paleta mostrada en el wireframe, ya que el PDF no especifica códigos HEX exactos.

## Ejecutar

Como usa `fetch()` para cargar JSON, abre el proyecto con un servidor local, no directamente con `file://`.

### Opción rápida

Con Python:

```bash
python -m http.server 8080
```

Después abre `http://localhost:8080`.

## Arquitectura

- `index.html` — Home / galería.
- `about.html` — About y colaboradores.
- `contact.html` — Contacto.
- `project.html?id=...` — plantilla reutilizable para cualquier proyecto.
- `css/` — estilos por página + variables/componentes compartidos.
- `js/components/` — navbar, footer, galería y fondo ambiental.
- `js/services/` — capa API-ready.
- `js/utils/` — DOM, animación y query params.
- `data/` — dummy JSON.
- `assets/` — reservado para artwork real, logos, iconos y medios.

## API-ready

`ProjectService` ya abstrae la obtención de proyectos. Actualmente consume `data/projects.json`.

Para conectar una API real, cambia el endpoint dentro de `js/services/project-service.js` sin modificar la galería ni las páginas.

`LogoService` hace lo mismo con `data/site.json` y está preparado para un endpoint como `/api/site/logo`.

## Animación ambiental

El fondo se construye con elementos HTML/CSS y JavaScript Vanilla. Incluye movimiento lento, parallax según pointer y soporte para `prefers-reduced-motion`.

## Artwork

Los gráficos incluidos son placeholders generados con CSS para demostrar layout, color y comportamiento. Sustituye los placeholders por los artworks finales dentro de `assets/` y, cuando exista backend, actualiza las URLs entregadas por la API.

## Visual revision — dark / editorial

The current revision intentionally moves the interface toward a sober, dark editorial portfolio inspired by the visual restraint and artwork-first presentation of Nicolas Delort's portfolio. The UI uses near-black backgrounds, thin separators, compact uppercase navigation, large typography, squared gallery tiles, and restrained ambient motion. Yellow and blue are reserved primarily for typographic accents and small interaction states.

The reference site uses a compact category-driven navigation (Illustration, Posters, Color, Books, Videos, Shop, About) and places the artwork at the center of the experience. This project adapts that principle to the approved wireframe categories rather than copying the reference layout.

## Entry point

The portfolio now opens from `welcome.html`, a minimal visual landing screen that routes to Work, About and Contact. `index.html` is the visual Work/Gallery section.

## Web3Forms + Cloudflare

La integración del formulario de contacto está documentada en `WEB3FORMS_CLOUDFLARE.md`. El formulario usa el POST HTML nativo de Web3Forms para evitar el preflight CORS del `fetch()` y conserva hCaptcha gratuito.
