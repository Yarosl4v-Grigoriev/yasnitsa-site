(() => {
  const root = document.documentElement;
  const button = document.querySelector('.winter-switch');
  const snow = document.createElement('div');
  snow.className = 'winter-snow';
  snow.setAttribute('aria-hidden', 'true');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'yasnitsa-snow';
  let preference = null;
  try { preference = localStorage.getItem(key); } catch { /* Storage is optional. */ }

  for (let i = 0; i < 28; i++) {
    const flake = document.createElement('span');
    flake.className = 'winter-flake';
    flake.textContent = i % 3 === 0 ? '❅' : '❄︎';
    flake.style.setProperty('--left', ((i + Math.random()) / 28 * 100) + '%');
    flake.style.setProperty('--size', (9 + Math.random() * 9) + 'px');
    const duration = 9 + Math.random() * 9;
    flake.style.setProperty('--duration', duration + 's');
    flake.style.setProperty('--delay', -Math.random() * duration + 's');
    flake.style.setProperty('--drift', (Math.random() * 90 - 45) + 'px');
    snow.append(flake);
  }

  const lights = document.querySelector('.winter-lights');
  const colours = ['#ffd381', '#ff9b87', '#99ddce', '#ffdb9e'];
  const redrawLights = () => {
    const count = Math.ceil(lights.clientWidth / 100);
    if (lights.childElementCount === count) return;
    const bulbs = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const bulb = document.createElement('i');
      bulb.className = 'winter-bulb';
      bulb.style.setProperty('--lamp-index', i);
      bulb.style.setProperty('--bulb-colour', colours[i % colours.length]);
      bulbs.append(bulb);
    }
    lights.replaceChildren(bulbs);
  };
  redrawLights();
  new ResizeObserver(redrawLights).observe(lights);
  const bird = document.createElement('span');
  bird.className = 'winter-bird';
  snow.append(bird);

  function render() {
    const enabled = preference === 'on' || (preference !== 'off' && !motion.matches);
    const english = root.lang.startsWith('en');
    snow.hidden = !enabled;
    root.dataset.winterMotion = enabled && !motion.matches ? 'on' : 'off';
    bird.hidden = motion.matches;
    button.setAttribute('aria-pressed', String(enabled));
    button.textContent = english ? 'Snowflakes' : 'Снежинки';
    button.title = english
      ? (enabled ? 'Turn snowflakes off' : 'Turn snowflakes on')
      : (enabled ? 'Выключить снежинки' : 'Включить снежинки');
  }

  button.addEventListener('click', () => {
    preference = snow.hidden ? 'on' : 'off';
    try { localStorage.setItem(key, preference); } catch { /* Keep the choice for this page. */ }
    render();
  });
  addEventListener('storage', event => {
    if (event.key === key || event.key === null) {
      preference = event.newValue;
      render();
    }
  });
  motion.addEventListener('change', render);
  new MutationObserver(render).observe(root, {attributes: true, attributeFilter: ['lang']});
  render();
  document.body.append(snow);
  button.hidden = false;
})();
