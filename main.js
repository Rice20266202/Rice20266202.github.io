(() => {
  document.documentElement.classList.add('has-js');
  const burger = document.querySelector('.nav__burger');
  const menu = document.querySelector('#mobile-menu');
  if (burger && menu) {
    burger.hidden = false;
    const setOpen = (open) => {
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.hidden = !open;
    };
    burger.addEventListener('click', () => setOpen(menu.hidden));
    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        setOpen(false);
        const target = document.getElementById(link.hash.slice(1));
        if (target) {
          target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
          target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
        }
      });
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !menu.hidden) { setOpen(false); burger.focus(); }
    });
    window.matchMedia('(min-width: 821px)').addEventListener('change', (event) => {
      if (event.matches) setOpen(false);
    });
  }
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  const video = document.querySelector('.bg-video');
  const toggle = document.querySelector('.video-toggle');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (video && toggle) {
    const showState = () => {
      toggle.textContent = video.paused ? 'Play background' : 'Pause background';
      toggle.setAttribute('aria-pressed', String(video.paused));
    };
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      if (video.paused) video.play().catch(showState);
      else video.pause();
    });
    video.addEventListener('play', showState);
    video.addEventListener('pause', showState);
    video.addEventListener('error', () => { toggle.hidden = true; });
    const applyMotionPreference = () => {
      if (reduced.matches) video.pause();
      else video.play().catch(showState);
    };
    reduced.addEventListener('change', applyMotionPreference);
    applyMotionPreference();
    showState();
  }
})();
