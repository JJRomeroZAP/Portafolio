import { renderNavbar } from './components/navbar.js';
import { renderFooter } from './components/footer.js';
import { initAmbientBackground } from './components/ambient-background.js';
import { renderFilters, renderGallery } from './components/gallery.js';
import { ProjectService } from './services/project-service.js';
import { initReveal } from './utils/animation.js';
import { qs } from './utils/dom.js';

await Promise.all([renderNavbar(), renderFooter()]);
initAmbientBackground();

const categories = [
  { id: 'all', label: 'Todo' },
  { id: 'illustration', label: 'Ilustración' },
  { id: 'character-design', label: 'Diseño de Personaje' },
  { id: 'animation', label: 'Animación' }
];

let projects = [];
try {
  projects = await ProjectService.getAll();
  renderGallery(projects);
} catch (error) {
  qs('#gallery').innerHTML = '<p>No fue posible cargar los proyectos. Revisa el archivo data/projects.json.</p>';
}

// Bind filters.
const getInitialCategory = () => {
  const requested = new URLSearchParams(window.location.search).get('category');
  return categories.some(category => category.id === requested) ? requested : 'all';
};

const filterHandler = (category, updateUrl = true) => {
  const filtered = category === 'all' ? projects : projects.filter(project => project.category === category);
  renderGallery(filtered);
  renderFilters(categories, category, filterHandler);

  if (updateUrl) {
    const url = new URL(window.location.href);
    if (category === 'all') url.searchParams.delete('category');
    else url.searchParams.set('category', category);
    url.hash = 'work';
    window.history.replaceState({ category }, '', url);
  }
};

const initialCategory = getInitialCategory();
filterHandler(initialCategory, false);

window.addEventListener('portfolio:filter-work', event => {
  const category = event.detail?.category;
  if (categories.some(item => item.id === category)) {
    filterHandler(category);
    qs('#work')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

initReveal();
