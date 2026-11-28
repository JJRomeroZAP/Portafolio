import { qs, escapeHTML } from '../utils/dom.js';

export function renderFilters(categories, active = 'all', onSelect) {
  const host = qs('#category-filters');
  if (!host) return;
  host.innerHTML = categories.map(category => `
    <button class="filter-button ${category.id === active ? 'is-active' : ''}" data-category="${category.id}" role="tab" aria-selected="${category.id === active}">${category.label}</button>
  `).join('');
  host.querySelectorAll('[data-category]').forEach(button => {
    button.addEventListener('click', () => onSelect(button.dataset.category));
  });
}

export function renderGallery(projects) {
  const host = qs('#gallery');
  if (!host) return;
  host.innerHTML = projects.map((project, index) => {
    const imageUrl = project.images?.[0]?.url || '';
    return `
      <a class="project-card" href="project.html?id=${encodeURIComponent(project.id)}" style="--project-accent:${project.accent}; animation-delay:${index * 70}ms">
        <div class="project-card__art" ${imageUrl ? `style="background-image:url('${escapeHTML(imageUrl)}')"` : ''} aria-label="${escapeHTML(project.title)}"></div>
        <span class="project-card__arrow">↗</span>
        <div class="project-card__overlay">
          <h3 class="project-card__title">${escapeHTML(project.title)}</h3>
          <p class="project-card__meta">${escapeHTML(project.categoryLabel)} · ${escapeHTML(project.year)}</p>
        </div>
      </a>
    `;
  }).join('');
}
