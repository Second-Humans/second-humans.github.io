(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  if (still.matches) return;
  const root = document.documentElement;

  const reveal = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.remove('is-armed');
      reveal.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -20% 0px', threshold: 1 });

  // Arm before enabling transitions, so elements jump to their start state instead of animating to it.
  for (const el of document.querySelectorAll('.bracket, .statement .line')) {
    el.classList.add('is-armed');
    reveal.observe(el);
  }
  root.getBoundingClientRect();
  root.classList.add('motion');

  const holder = document.querySelector('.hero-mark');
  if (!holder || navigator.connection?.saveData) return;
  const video = document.createElement('video');
  video.className = 'sphere';
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = 'auto';
  // iOS only autoplays when muted is present as an attribute, not just set as a property.
  video.setAttribute('muted', '');
  video.setAttribute('aria-hidden', 'true');
  video.src = '/assets/sphere.mp4';
  video.addEventListener('playing', () => holder.classList.add('is-turning'), { once: true });
  holder.appendChild(video);

  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !still.matches) video.play().catch(() => {});
    else video.pause();
  }).observe(holder);
  still.addEventListener('change', () => {
    if (!still.matches) return;
    video.pause();
    holder.classList.remove('is-turning');
  });
})();
