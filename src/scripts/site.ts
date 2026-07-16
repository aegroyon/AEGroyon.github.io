const menuButton = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
const navigation = document.querySelector<HTMLElement>('[data-site-nav]');
const header = document.querySelector<HTMLElement>('[data-site-header]');

const setMenuState = (open: boolean) => {
  if (!menuButton || !navigation) return;
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.dataset.open = String(open);
  document.body.classList.toggle('menu-open', open);
};

menuButton?.addEventListener('click', () => setMenuState(menuButton.getAttribute('aria-expanded') !== 'true'));
navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenuState(false)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
    setMenuState(false);
    menuButton.focus();
  }
});

const updateHeaderState = () => { if (header) header.dataset.scrolled = String(window.scrollY > 18); };
updateHeaderState();
window.addEventListener('scroll', updateHeaderState, { passive: true });

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reducedMotion && 'IntersectionObserver' in window) {
  const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
  document.documentElement.classList.add('motion-enabled');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  targets.forEach((target) => observer.observe(target));
}
