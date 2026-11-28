import { qs } from '../utils/dom.js';
import { LogoService } from '../services/logo-service.js';

export async function renderNavbar() {
  const host = qs('[data-component="navbar"]');
  if (!host) return;
  const logo = await LogoService.getLogo().catch(() => ({ short: 'JR', name: 'Jesús Romero' }));
  host.innerHTML = `
    <header class="navbar">
      <a class="logo" href="welcome.html" aria-label="Ir al inicio"><span class="logo-mark">${logo.short}</span>${logo.name}</a>
      <button class="mobile-toggle" aria-label="Abrir menú" aria-expanded="false">☰</button>
      <nav class="nav-links" aria-label="Navegación principal">
        <div class="nav-work-wrap">
          <button class="nav-work-button" aria-expanded="false">Work +</button>
          <div class="work-menu">
            <a href="index.html?category=illustration#work" data-work-category="illustration">Ilustración</a>
            <a href="index.html?category=character-design#work" data-work-category="character-design">Diseño de Personaje</a>
            <a href="index.html?category=3d#work" data-work-category="3d">Modelado 3D</a>
            <a href="index.html?category=animation#work" data-work-category="animation">Animación</a>
          </div>
        </div>
        <a href="about.html">About</a>
        <a href="contact.html">Contacto</a>
      </nav>
    </header>`;

  const mobileToggle = qs('.mobile-toggle', host);
  const nav = qs('.nav-links', host);
  mobileToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    mobileToggle.setAttribute('aria-expanded', String(open));
  });

  const workButton = qs('.nav-work-button', host);
  const workMenu = qs('.work-menu', host);
  workButton.addEventListener('click', () => {
    const open = workMenu.classList.toggle('is-open');
    workButton.setAttribute('aria-expanded', String(open));
  });

  host.querySelectorAll('[data-work-category]').forEach(link => {
    link.addEventListener('click', event => {
      const category = link.dataset.workCategory;
      const onWorkPage = document.body.dataset.page === 'home';

      if (onWorkPage) {
        event.preventDefault();
        workMenu.classList.remove('is-open');
        workButton.setAttribute('aria-expanded', 'false');
        window.dispatchEvent(new CustomEvent('portfolio:filter-work', {
          detail: { category }
        }));
      }
    });
  });

  document.addEventListener('click', event => {
    if (!host.contains(event.target)) workMenu.classList.remove('is-open');
  });
}
