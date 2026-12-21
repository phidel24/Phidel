const yearElement = document.getElementById('year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Motion preference toggle for the whole site.
(() => {
  const button = document.querySelector('.footer-motion-toggle');
  const label = document.querySelector('.footer-motion-state');
  if (!button || !label || !window.matchMedia) return;

  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'portfolio-motion-choice-v1';
  let choice = null;
  try {
    const saved = window.localStorage.getItem(key);
    if (saved === 'on' || saved === 'off') choice = saved;
  } catch {
    // The preference still works in this page if storage is unavailable.
  }
  let enabled = false;

  function apply() {
    enabled = choice === null ? !media.matches : choice === 'on';
    document.documentElement.dataset.motion = enabled ? 'on' : 'off';
    button.setAttribute('aria-pressed', String(enabled));
    label.textContent = enabled ? 'on' : 'off';
    window.dispatchEvent(new Event('portfolio-motion-change'));
  }

  button.addEventListener('click', () => {
    choice = enabled ? 'off' : 'on';
    try { window.localStorage.setItem(key, choice); } catch {}
    apply();
  });
  const systemChanged = () => { if (choice === null) apply(); };
  if (media.addEventListener) media.addEventListener('change', systemChanged);
  else if (media.addListener) media.addListener(systemChanged);
  window.addEventListener('storage', event => {
    if (event.key !== key) return;
    choice = event.newValue === 'on' || event.newValue === 'off' ? event.newValue : null;
    apply();
  });
  // Re-read a saved preference when a previous page returns from browser history.
  window.addEventListener('pageshow', () => {
    try {
      const saved = window.localStorage.getItem(key);
      if (saved === 'on' || saved === 'off') choice = saved;
      else if (saved === null && media.matches !== undefined) choice = null;
    } catch {}
    apply();
  });
  apply();
  button.hidden = false;
})();
