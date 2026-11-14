/* Small enhancements; all pages and reel controls also work without JavaScript. */
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
function closeMenu() {
  nav?.classList.remove('is-open');
  toggle?.setAttribute('aria-expanded', 'false');
}
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    toggle.focus();
  }
});
const hero = document.querySelector('.hero-video');
const motionToggle = document.querySelector('.motion-toggle');
if (hero && motionToggle) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const updateButton = () => {
    motionToggle.textContent = hero.paused ? 'Play background' : 'Pause background';
    motionToggle.setAttribute('aria-label', hero.paused ? 'Play background video' : 'Pause background video');
  };
  function respectMotionPreference() {
    if (reducedMotion.matches) { hero.autoplay = false; hero.pause(); }
    updateButton();
  }
  respectMotionPreference();
  reducedMotion.addEventListener('change', respectMotionPreference);
  hero.addEventListener('play', updateButton);
  hero.addEventListener('pause', updateButton);
  motionToggle.addEventListener('click', () => {
    if (hero.paused) hero.play().catch(updateButton);
    else hero.pause();
  });
}
// Pause the other reels when one starts playing.
document.querySelectorAll('video[controls]').forEach(video => {
  video.addEventListener('play', () => {
    document.querySelectorAll('video[controls]').forEach(other => {
      if (other !== video) other.pause();
    });
  });
});
