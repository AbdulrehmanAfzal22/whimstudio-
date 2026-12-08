(() => {
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const motion = window.Motion;
  if (motionPreference.matches || !motion) return;

  const { animate, stagger } = motion;
  const copy = animate('[data-hero-intro]', { opacity: [0.65, 1], y: [18, 0] }, {
    duration: 0.64, delay: stagger(0.09), ease: [0.22, 1, 0.36, 1],
  });
  const prints = animate('[data-hero-print]', { opacity: [0.66, 1], y: [28, 0], scale: [0.94, 1] }, {
    duration: 0.84, delay: stagger(0.13, { startDelay: 0.08 }), ease: [0.22, 1, 0.36, 1],
  });

  motionPreference.addEventListener('change', () => {
    if (!motionPreference.matches) return;
    copy.complete();
    prints.complete();
  }, { once: true });
})();
