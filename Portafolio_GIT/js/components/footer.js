import { qs } from '../utils/dom.js';

export function renderFooter() {
  const host = qs('[data-component="footer"]');
  if (!host) return;
  host.innerHTML = `
    <footer class="site-footer">
      <div class="footer-inner">
        <a class="footer-brand" href="welcome.html">JR</a>
        <div class="footer-links">
          <a href="index.html#work">Work</a>
          <a href="about.html">About</a>
          <a href="contact.html">Contact</a>
        </div>
        <div class="footer-meta"><span>© 2026</span><span>Illustration · Character · Animation</span></div>
      </div>
    </footer>`;
}
