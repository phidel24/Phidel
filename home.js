// The hero lets visitors explore three principles with a mouse, touch or keyboard.
const wordDescriptions = {
  question: 'Start with the problem, not the assumption.',
  explore: 'Stay open to more than the first possible answer.',
  build: 'Turn a useful idea into something people can try.'
};
const wordButtons = document.querySelectorAll('.word-option');
const wordDescription = document.getElementById('wordDescription');
const wordSwitcher = document.querySelector('.word-switcher');

wordButtons.forEach((button, index) => {
  const initiallyActive = button.classList.contains('is-active');
  button.setAttribute('aria-pressed', String(initiallyActive));
  if (initiallyActive && wordSwitcher) wordSwitcher.style.setProperty('--glass-index', index);
  button.addEventListener('click', () => {
    wordButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    if (wordSwitcher) wordSwitcher.style.setProperty('--glass-index', index);
    wordDescription.textContent = wordDescriptions[button.dataset.word];
  });
});

// Scroll-linked entrance for the four existing approach articles only.
(() => {
  const section = document.querySelector('#approach');
  if (!section || !window.matchMedia || !window.requestAnimationFrame) return;

  const grid = section.querySelector('.approach-grid');
  const steps = [...section.querySelectorAll('.approach-grid article')];
  if (!grid || steps.length !== 4) return;

  let enabled = false;
  let frame = null;
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

  function render() {
    frame = null;
    if (!enabled) return;
    const viewport = window.innerHeight;
    const width = grid.getBoundingClientRect().width;
    const compact = window.innerWidth <= 900;

    // Read every card before updating transforms.
    const positions = steps.map(step => step.getBoundingClientRect().top);
    // Wide layout: Question/Understand enter from left, Build/Learn from right.
    // Two-column layout: one card enters from each side in each row.
    const directions = compact ? [-1, 1, -1, 1] : [-1.25, -0.75, 0.75, 1.25];
    const travel = Math.min(compact ? 230 : 350, width * (compact ? 0.46 : 0.29));
    positions.forEach((top, index) => {
      // As the top enters the viewport and moves toward the middle, slide into place.
      const progress = clamp((viewport * 0.98 - top) / Math.max(1, viewport * 0.62), 0, 1);
      const eased = progress * progress * (3 - 2 * progress);
      const distance = directions[index] * travel * (1 - eased);
      steps[index].style.setProperty('--approach-x', distance.toFixed(2) + 'px');
    });
  }

  function schedule() {
    if (enabled && frame === null) frame = window.requestAnimationFrame(render);
  }

  function applyPreference() {
    if (frame !== null) window.cancelAnimationFrame(frame);
    frame = null;
    enabled = document.documentElement.dataset.motion === 'on';
    section.dataset.slideMotion = enabled ? 'on' : 'off';
    if (enabled) render();
    else steps.forEach(step => step.style.removeProperty('--approach-x'));
  }

  window.addEventListener('portfolio-motion-change', applyPreference);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
  window.addEventListener('pageshow', schedule);
  applyPreference();
})();
