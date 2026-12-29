const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  mobileMenu.hidden = !open;
});
mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mobileMenu.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Abrir menú');
}));
document.querySelector('#year').textContent = new Date().getFullYear();

const visual = document.querySelector('.hero-visual');

if (visual) {
  const logo = visual.querySelector('.hero-video-key');
  const replay = visual.querySelector('.replay-logo');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let active = false, timer, url, file;
  visual.classList.add('video-fallback');
  async function playLogo() {
    if (active) return;
    active = true;
    replay.hidden = true;
    try {
      if (!file) {
        const response = await fetch(logo.dataset.src);
        if (!response.ok) throw Error('Logo');
        file = await response.blob();
      }
      if (url) URL.revokeObjectURL(url);
      url = URL.createObjectURL(file);
      logo.src = url;
      await logo.decode();
      visual.classList.remove('video-fallback');
      visual.classList.add('playing-logo');
      timer = setTimeout(() => {active = false; replay.hidden = false}, 6100);
    } catch {
      active = false;
      visual.classList.add('video-fallback');
      replay.hidden = false;
    }
  }
  replay.addEventListener('click',playLogo);
  const observer = new IntersectionObserver(entries=>{
    if (!entries[0].isIntersecting || document.hidden) return;
    observer.disconnect();
    document.removeEventListener('visibilitychange',observeLogo);
    if (!motion.matches) playLogo();
    else replay.hidden = false;
  });
  function observeLogo(){observer.disconnect();observer.observe(visual)}
  document.addEventListener('visibilitychange',observeLogo);
  observeLogo();
}
