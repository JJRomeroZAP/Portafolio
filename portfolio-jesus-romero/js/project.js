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
  const images = project.images.map((image, index) => `<div class="project-image" style="background:${image.background}">${escapeHTML(image.mark || String(index + 1).padStart(2, '0'))}</div>`).join('');
  view.innerHTML = `
    <section class="project-header reveal">
      <div><p class="eyebrow">${escapeHTML(project.categoryLabel)} · ${escapeHTML(project.year)}</p><h1>${escapeHTML(project.title)}</h1><p class="project-header__description">${escapeHTML(project.description)}</p></div>
      <div class="project-meta">
        <div class="project-meta__item"><span class="project-meta__label">Tools</span><span class="project-meta__value">${project.tools.map(escapeHTML).join(', ')}</span></div>
        <div class="project-meta__item"><span class="project-meta__label">Role</span><span class="project-meta__value">${escapeHTML(project.role)}</span></div>
      </div>
    </section>
    <section class="project-cover reveal" data-mark="${escapeHTML(project.mark)}" style="--project-bg:${project.background};--project-accent:${project.accent}"></section>
    <section class="project-content reveal"><p>${escapeHTML(project.story)}</p><div class="project-images">${images}</div></section>
    <nav class="project-nav"><a href="index.html#work">← Todos los proyectos</a><a href="contact.html">Hablemos →</a></nav>`;
}

initReveal();
