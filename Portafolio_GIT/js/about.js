import { renderNavbar } from './components/navbar.js';
import { renderFooter } from './components/footer.js';
import { initAmbientBackground } from './components/ambient-background.js';
import { initReveal } from './utils/animation.js';
import { qs, escapeHTML } from './utils/dom.js';
import { SiteService } from './services/site-service.js';

await Promise.all([renderNavbar(), renderFooter()]);
initAmbientBackground();

try {
  const media = await SiteService.getMedia();
  const portrait = qs('.portrait-card__image');
  if (portrait && media.portraitUrl) portrait.src = escapeHTML(media.portraitUrl);
} catch (error) {
  console.warn('Portrait: usando placeholder visual.', error);
}

const collaborators = ['Studio Norte', 'Righteous Robot', 'Inspiranimation', 'Nicolas Delort', 'Creative Friends', 'Independent Artists'];
qs('#collaborators').innerHTML = collaborators.map(name => `<span class="collaborator">${name}</span>`).join('');
initReveal();
