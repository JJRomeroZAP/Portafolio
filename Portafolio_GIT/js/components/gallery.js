import { qs, escapeHTML } from '../utils/dom.js';

export function renderFilters(categories, active = 'all', onSelect) {
  const host = qs('#category-filters');
  if (!host) return;

  host.innerHTML = categories.map(category => `
    <button
      class="filter-button ${category.id === active ? 'is-active' : ''}"
      data-category="${category.id}"
      role="tab"
      aria-selected="${category.id === active}"
    >
      ${category.label}
    </button>
  `).join('');

  host.querySelectorAll('[data-category]').forEach(button => {
    button.addEventListener('click', () => {
      onSelect(button.dataset.category);
    });
  });
}

export function renderGallery(projects) {
  const host = qs('#gallery');
  if (!host) return;

  host.innerHTML = projects.map((project, index) => {
    const media = project.images?.[0];
    const imageUrl = media?.url || '';
    const mediaType = media?.type || 'image';
    const poster = media.poster || '';

    let mediaHTML = '';

    /*
     * VIDEO
     * Los videos se reproducen automáticamente como preview.
     * No tienen controles porque son únicamente thumbnails.
     */
    if (mediaType === 'video') {
      mediaHTML = `
        <video
          class="project-card__media project-card__video"
      src="${escapeHTML(imageUrl)}"
      ${media.poster ? `poster="${escapeHTML(media.poster)}"` : ''}
      muted
      playsinline
      preload="metadata"
      data-preview-start="${Number(media.previewStart || 0)}"
      data-preview-duration="${Number(media.previewDuration || 3)}"
        ></video>
      `;
    }

    /*
     * GIF
     * Los GIF funcionan directamente como imágenes.
     */
    else if (mediaType === 'gif') {
      mediaHTML = `
        <img
        class="project-card__media project-card__image"
      src="${escapeHTML(imageUrl)}"
      alt="${escapeHTML(project.title)}"
        />
      `;
    }

    /*
     * IMAGEN NORMAL
     */
    else {
      mediaHTML = `
        <img
      class="project-card__media project-card__image"
      src="${escapeHTML(imageUrl)}"
      alt="${escapeHTML(project.title)}"
        />
      `;
    }

    return `
      <a
        class="project-card"
        href="project.html?id=${encodeURIComponent(project.id)}"
        style="--project-accent:${project.accent}; animation-delay:${index * 70}ms"
      >

        <div
          class="project-card__art"
        >
          ${mediaHTML}
        </div>

        <span class="project-card__arrow">↗</span>

        <div class="project-card__overlay">
          <h3 class="project-card__title">
            ${escapeHTML(project.title)}
          </h3>

          <p class="project-card__meta">
            ${escapeHTML(project.categoryLabel)} · ${escapeHTML(project.year)}
          </p>
        </div>

      </a>
    `;
  }).join('');



const previewVideos = host.querySelectorAll('.project-card__video');

previewVideos.forEach(video => {
  const start = Number(video.dataset.previewStart || 0);
  const duration = Number(video.dataset.previewDuration || 3);

  let previewEnd = start + duration;

  video.addEventListener('loadedmetadata', () => {
    // Evita que el inicio supere la duración real del video
    const safeStart = Math.min(
      start,
      Math.max(0, video.duration - 0.1)
    );

    previewEnd = Math.min(
      safeStart + duration,
      video.duration
    );

    video.currentTime = safeStart;

    video.play().catch(() => {});
  });

  video.addEventListener('timeupdate', () => {
    if (video.currentTime >= previewEnd) {
      video.currentTime = start;
      video.play().catch(() => {});
    }
  });
});
}