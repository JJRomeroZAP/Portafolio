import { initAmbientBackground } from './components/ambient-background.js';
import { SiteService } from './services/site-service.js';
import { escapeHTML } from './utils/dom.js';

initAmbientBackground();

const art = document.querySelector('.welcome__art');
try {
  const media = await SiteService.getMedia();
  if (media.welcomeArtUrl) {
    art.classList.add('welcome__art--image');
    art.innerHTML = `<img src="${escapeHTML(media.welcomeArtUrl)}" alt="" />`;
  }
} catch (error) {
  console.warn('Welcome art: usando placeholder visual.', error);
}

document.querySelectorAll('.welcome-link').forEach(link => {
  link.addEventListener('click', () => document.body.classList.add('is-leaving'));
});
