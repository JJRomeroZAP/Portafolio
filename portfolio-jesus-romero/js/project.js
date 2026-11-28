import { renderNavbar } from './components/navbar.js';
import { renderFooter } from './components/footer.js';
import { initAmbientBackground } from './components/ambient-background.js';
import { ProjectService } from './services/project-service.js';
import { getQueryParam } from './utils/router.js';
import { qs, escapeHTML } from './utils/dom.js';
import { initReveal } from './utils/animation.js';

await Promise.all([renderNavbar(), renderFooter()]);
initAmbientBackground();

const id = getQueryParam('id');
const project = id ? await ProjectService.getById(id).catch(() => null) : null;
const view = qs('#project-view');

if (!project) {
  view.innerHTML = `<section class="error-view"><p class="eyebrow">Proyecto</p><h1>No encontrado.</h1><a class="button button--dark" href="index.html#work">Volver a la galería ↩</a></section>`;
} else {
  const images = project.images || [];
  const coverUrl = images[0]?.url || '';
  const imageMarkup = images.map((image, index) => `
    <figure class="project-image">
      <button class="project-image__button" type="button" data-lightbox-index="${index}" aria-label="Ver imagen ${index + 1} en pantalla completa">
        <img src="${escapeHTML(image.url)}" alt="${escapeHTML(project.title)} — imagen ${index + 1}" loading="lazy">
      </button>
    </figure>
  `).join('');

  view.innerHTML = `
    <section class="project-header reveal">
      <div><p class="eyebrow">${escapeHTML(project.categoryLabel)} · ${escapeHTML(project.year)}</p><h1>${escapeHTML(project.title)}</h1><p class="project-header__description">${escapeHTML(project.description)}</p></div>
      <div class="project-meta">
        <div class="project-meta__item"><span class="project-meta__label">Tools</span><span class="project-meta__value">${project.tools.map(escapeHTML).join(', ')}</span></div>
        <div class="project-meta__item"><span class="project-meta__label">Role</span><span class="project-meta__value">${escapeHTML(project.role)}</span></div>
      </div>
    </section>
    ${coverUrl ? `<button class="project-cover reveal" type="button" data-lightbox-index="0" aria-label="Ver portada de ${escapeHTML(project.title)} en pantalla completa"><img src="${escapeHTML(coverUrl)}" alt="${escapeHTML(project.title)} — portada"></button>` : ''}
    <section class="project-content reveal"><p>${escapeHTML(project.story)}</p><div class="project-images">${imageMarkup}</div></section>
    <nav class="project-nav"><a href="index.html#work">← Todos los proyectos</a><a href="contact.html">Hablemos →</a></nav>`;
}

initReveal();

const lightbox = document.createElement('div');
lightbox.className = 'project-lightbox';
lightbox.setAttribute('aria-hidden', 'true');
lightbox.innerHTML = `
  <div class="project-lightbox__backdrop" data-lightbox-close></div>
  <div class="project-lightbox__dialog" role="dialog" aria-modal="true" aria-label="Galería de proyecto">
    <button class="project-lightbox__close" type="button" aria-label="Cerrar" data-lightbox-close>×</button>
    <button class="project-lightbox__prev" type="button" aria-label="Imagen anterior">←</button>
    <figure class="project-lightbox__figure">
      <div class="project-lightbox__viewport" tabindex="0" aria-label="Imagen ampliable. Usa la rueda del mouse o los botones para hacer zoom; arrastra para moverla.">
        <img class="project-lightbox__image" alt="">
      </div>
      <div class="project-lightbox__toolbar" aria-label="Controles de zoom">
        <button class="project-lightbox__zoom-out" type="button" aria-label="Alejar">−</button>
        <button class="project-lightbox__zoom-reset" type="button" aria-label="Restablecer zoom">100%</button>
        <button class="project-lightbox__zoom-in" type="button" aria-label="Acercar">+</button>
        <figcaption class="project-lightbox__counter"></figcaption>
      </div>
    </figure>
    <button class="project-lightbox__next" type="button" aria-label="Imagen siguiente">→</button>
  </div>`;
document.body.appendChild(lightbox);

const galleryImages = project?.images || [];
const viewport = lightbox.querySelector('.project-lightbox__viewport');
const imageEl = lightbox.querySelector('.project-lightbox__image');
let zoom = 1;
let panX = 0;
let panY = 0;
let dragging = false;
let dragStartX = 0;
let dragStartY = 0;
let startPanX = 0;
let startPanY = 0;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const applyTransform = () => {
  imageEl.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${zoom})`;
  lightbox.querySelector('.project-lightbox__zoom-reset').textContent = `${Math.round(zoom * 100)}%`;
};
const resetZoom = () => {
  zoom = 1;
  panX = 0;
  panY = 0;
  applyTransform();
};
const setZoom = (nextZoom, originX = 0, originY = 0) => {
  const oldZoom = zoom;
  zoom = clamp(nextZoom, 1, 4);
  if (zoom === oldZoom) return;
  const ratio = zoom / oldZoom;
  panX = originX - (originX - panX) * ratio;
  panY = originY - (originY - panY) * ratio;
  applyTransform();
};

const openLightbox = (index = 0) => {
  if (!galleryImages.length) return;
  const safeIndex = (index + galleryImages.length) % galleryImages.length;
  lightbox.dataset.index = String(safeIndex);
  const image = galleryImages[safeIndex];
  imageEl.src = image.url;
  imageEl.alt = `${project.title} — imagen ${safeIndex + 1}`;
  lightbox.querySelector('.project-lightbox__counter').textContent = `${String(safeIndex + 1).padStart(2, '0')} / ${String(galleryImages.length).padStart(2, '0')}`;
  resetZoom();
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.classList.add('lightbox-open');
  requestAnimationFrame(() => viewport.focus());
};
const closeLightbox = () => {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('lightbox-open');
  imageEl.style.transform = '';
};
const moveLightbox = direction => openLightbox(Number(lightbox.dataset.index || 0) + direction);

document.querySelectorAll('[data-lightbox-index]').forEach(trigger => trigger.addEventListener('click', () => openLightbox(Number(trigger.dataset.lightboxIndex))));
lightbox.querySelector('[data-lightbox-close]').addEventListener('click', closeLightbox);
lightbox.querySelector('.project-lightbox__close').addEventListener('click', closeLightbox);
lightbox.querySelector('.project-lightbox__prev').addEventListener('click', () => moveLightbox(-1));
lightbox.querySelector('.project-lightbox__next').addEventListener('click', () => moveLightbox(1));
lightbox.querySelector('.project-lightbox__zoom-in').addEventListener('click', () => setZoom(zoom + .25));
lightbox.querySelector('.project-lightbox__zoom-out').addEventListener('click', () => setZoom(zoom - .25));
lightbox.querySelector('.project-lightbox__zoom-reset').addEventListener('click', resetZoom);

viewport.addEventListener('wheel', event => {
  if (!lightbox.classList.contains('is-open')) return;
  event.preventDefault();
  const rect = viewport.getBoundingClientRect();
  const x = event.clientX - rect.left - rect.width / 2;
  const y = event.clientY - rect.top - rect.height / 2;
  setZoom(zoom + (event.deltaY < 0 ? .2 : -.2), x, y);
}, { passive: false });

viewport.addEventListener('pointerdown', event => {
  if (zoom <= 1) return;
  dragging = true;
  viewport.setPointerCapture(event.pointerId);
  dragStartX = event.clientX;
  dragStartY = event.clientY;
  startPanX = panX;
  startPanY = panY;
  viewport.classList.add('is-dragging');
});
viewport.addEventListener('pointermove', event => {
  if (!dragging) return;
  panX = startPanX + event.clientX - dragStartX;
  panY = startPanY + event.clientY - dragStartY;
  applyTransform();
});
const stopDragging = () => { dragging = false; viewport.classList.remove('is-dragging'); };
viewport.addEventListener('pointerup', stopDragging);
viewport.addEventListener('pointercancel', stopDragging);

viewport.addEventListener('dblclick', event => {
  const rect = viewport.getBoundingClientRect();
  const x = event.clientX - rect.left - rect.width / 2;
  const y = event.clientY - rect.top - rect.height / 2;
  if (zoom > 1) resetZoom(); else setZoom(2, x, y);
});

document.addEventListener('keydown', event => {
  if (!lightbox.classList.contains('is-open')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') moveLightbox(-1);
  if (event.key === 'ArrowRight') moveLightbox(1);
  if (event.key === '+' || event.key === '=') setZoom(zoom + .25);
  if (event.key === '-' || event.key === '_') setZoom(zoom - .25);
  if (event.key === '0') resetZoom();
});
