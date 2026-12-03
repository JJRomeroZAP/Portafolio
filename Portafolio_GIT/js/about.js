import { renderNavbar } from './components/navbar.js';
import { renderFooter } from './components/footer.js';
import { initAmbientBackground } from './components/ambient-background.js';
import { initReveal } from './utils/animation.js';
import { qs, escapeHTML } from './utils/dom.js';
import { SiteService } from './services/site-service.js';

await Promise.all([renderNavbar(), renderFooter()]);
initAmbientBackground();

try {
  const site = await SiteService.getSite();
  const media = site.media || {};
  const portraitUrl = media.aboutArtUrl || media.portraitUrl || '';
  const frame = qs('#portrait-frame');
  const portrait = qs('#portrait-image');
  const placeholder = qs('#portrait-placeholder');

  if (portrait && frame && portraitUrl) {
    portrait.src = portraitUrl;
    frame.hidden = false;
    if (placeholder) placeholder.hidden = true;
  }

  const gallery = qs('#about-gallery');
  const gallerySection = qs('#about-gallery-section');
  const galleryUrls = Array.isArray(media.aboutGalleryUrls) ? media.aboutGalleryUrls.filter(Boolean) : [];

  if (gallery && gallerySection && galleryUrls.length) {
    gallery.innerHTML = galleryUrls.slice(0, 8).map((url, index) => `
      <div class="about-gallery__item">
        <img src="${escapeHTML(url)}" alt="Selected work ${index + 1}" loading="lazy">
      </div>`).join('');
    gallerySection.hidden = false;
  }
} catch (error) {
  console.warn('About media: usando placeholders visuales.', error);
}

initReveal();
