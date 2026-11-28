import { renderNavbar } from './components/navbar.js';
import { renderFooter } from './components/footer.js';
import { initAmbientBackground } from './components/ambient-background.js';
import { initReveal } from './utils/animation.js';
import { qs } from './utils/dom.js';

await Promise.all([renderNavbar(), renderFooter()]);
initAmbientBackground();

const collaborators = ['Studio Norte', 'Righteous Robot', 'Inspiranimation', 'Nicolas Delort', 'Creative Friends', 'Independent Artists'];
qs('#collaborators').innerHTML = collaborators.map(name => `<span class="collaborator">${name}</span>`).join('');
initReveal();
