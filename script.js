// Shared navigation and page interactions.
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

document.querySelectorAll('.faq-list details').forEach(item => {
  item.addEventListener('toggle', () => {
    if (item.open) document.querySelectorAll('.faq-list details').forEach(other => {
      if (other !== item) other.open = false;
    });
  });
});

// Full-viewport project slideshow: one photograph at a time, 5-second cadence.
(() => {
  const hero = document.querySelector('.hero');
  const layerA = document.querySelector('.hero-photo-a');
  const layerB = document.querySelector('.hero-photo-b');
  if (!hero || !layerA || !layerB) return;

  const slides = [
    { src: 'assets/project-command-ipaja.jpg', pos: 'center 48%' },
    { src: 'assets/project-ikorodu-full.jpg', pos: 'center 50%' },
    { src: 'assets/project-top-crowns.jpg', pos: 'center 48%' },
    { src: 'assets/project-lekki.jpg', pos: 'center 52%' },
    { src: 'assets/project-magboro.jpg', pos: 'center 48%' },
    { src: 'assets/project-osun.jpg', pos: 'center 50%' },
    { src: 'assets/project-wawa.jpg', pos: 'center 50%' },
    { src: 'assets/project-ikorodu.jpg', pos: 'center 48%' },
    { src: 'assets/project-command.jpg', pos: 'center 50%' },
    { src: 'assets/project-hotel.jpg', pos: 'center 50%' }
  ];
  const progress = document.querySelector('.hero-progress');
  const counter = document.querySelector('.current-slide');
  const pauseButton = document.querySelector('.hero-pause');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, active = layerA, next = layerB, paused = reduceMotion.matches, timer = null;
  let started = false;

  slides.forEach((slide, i) => {
    const preload = new Image();
    preload.src = slide.src;
    if (progress) {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', `Show project photograph ${i + 1}`);
      button.addEventListener('click', () => show(i));
      progress.appendChild(button);
    }
  });
  const bars = progress ? [...progress.querySelectorAll('button')] : [];

  function updateControls() {
    if (counter) counter.textContent = String(index + 1).padStart(2, '0');
    bars.forEach((bar, i) => {
      if (i === index) bar.setAttribute('aria-current', 'true');
      else bar.removeAttribute('aria-current');
    });
    if (pauseButton) {
      pauseButton.setAttribute('aria-pressed', String(paused));
      pauseButton.innerHTML = paused ? 'Play' : 'Pause';
      pauseButton.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
    }
  }
  function show(target) {
    const img = new Image();
    img.onload = () => {
      next.style.backgroundImage = `url("${slides[target].src}")`;
      next.style.backgroundPosition = slides[target].pos;
      next.style.opacity = '1';
      active.style.opacity = '0';
      const old = active; active = next; next = old;
      index = target;
      updateControls();
    };
    img.src = slides[target].src;
  }
  function advance() { show((index + 1) % slides.length); }
  function stop() { if (timer) window.clearInterval(timer); timer = null; }
  function start() {
    stop();
    if (paused || document.hidden) return;
    timer = window.setInterval(advance, 5000);
  }
  if (!started) {
    layerA.style.backgroundImage = `url("${slides[0].src}")`;
    layerA.style.backgroundPosition = slides[0].pos;
    layerB.style.opacity = '0';
    started = true;
  }
  pauseButton?.addEventListener('click', () => { paused = !paused; updateControls(); start(); });
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  reduceMotion.addEventListener?.('change', event => { if (event.matches) { paused = true; updateControls(); stop(); } });
  updateControls(); start();
})();

// Keep the footer year current without hard-coding it.
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
