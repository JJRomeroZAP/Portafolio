import { qs } from '../utils/dom.js';

export function initAmbientBackground() {
  const host = qs('#ambient-background');
  if (!host) return;
  host.innerHTML = `
    <div class="ambient-grid"></div>
    <div class="ambient-orb ambient-orb--yellow"></div>
    <div class="ambient-orb ambient-orb--blue"></div>
    <div class="ambient-orb ambient-orb--gray"></div>`;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const orbs = [...host.querySelectorAll('.ambient-orb')];
  let targetX = 0, targetY = 0, x = 0, y = 0;
  window.addEventListener('pointermove', event => {
    targetX = (event.clientX / window.innerWidth - .5) * 24;
    targetY = (event.clientY / window.innerHeight - .5) * 24;
  }, { passive: true });

  const animate = () => {
    x += (targetX - x) * .035;
    y += (targetY - y) * .035;
    orbs.forEach((orb, index) => {
      const factor = (index + 1) * .75;
      const driftX = Math.sin(performance.now() / (5200 + index * 700)) * (14 + index * 5);
      const driftY = Math.cos(performance.now() / (6100 + index * 800)) * (10 + index * 4);
      orb.style.transform = `translate3d(${x * factor + driftX}px, ${y * factor + driftY}px, 0)`;
    });
    requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);
}
