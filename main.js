const burger = document.querySelector('.nav__burger');
const menu = document.querySelector('#mobile-menu');

if (burger && menu) {
  const setOpen = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
  };
  burger.addEventListener('click', () => setOpen(menu.hidden));
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
}

const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());

const video = document.querySelector('.bg-video');
const toggle = document.querySelector('.video-toggle');

if (video && toggle) {
  const updateToggle = () => {
    toggle.textContent = video.paused ? 'Play background' : 'Pause background';
    toggle.setAttribute('aria-pressed', String(video.paused));
  };
  toggle.addEventListener('click', () => {
    if (video.paused) video.play().catch(updateToggle);
    else video.pause();
  });
  video.addEventListener('play', updateToggle);
  video.addEventListener('pause', updateToggle);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.pause();
  }
  updateToggle();
}
