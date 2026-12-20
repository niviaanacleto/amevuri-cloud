/* O capítulo “O aroma” da abertura, em cena contínua na página da fragrância. */
(() => {
  'use strict';
  const box = document.querySelector('.hero .esfera-colecao');
  if (!box || typeof cenasAmevuri !== 'function') return;
  const notas = box.querySelector('.hero-art');
  const frasco = box.querySelector('.esfera-frasco');
  const frame = box.querySelector('canvas');
  const control = box.querySelector('button');
  const ctx = frame.getContext('2d');
  if (!ctx) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const makeCanvas = (width, height) => Object.assign(document.createElement('canvas'), {width, height});
  const chapter = 0.447;
  let draw, raf = 0, last = 0, clock = 0, pan = 0, target = 0;
  let paused = reduced.matches || !!navigator.connection?.saveData;
  let visible = true;

  function label() {
    const text = paused ? 'Animar a esfera' : 'Pausar animação da esfera';
    control.title = text;
    control.setAttribute('aria-label', text);
    control.querySelector('path').setAttribute('d', paused ? 'M8 5L19 12 8 19Z' : 'M9 5V19M15 5V19');
  }
  function stop() {
    cancelAnimationFrame(raf);
    raf = last = 0;
  }
  function schedule() {
    if (draw && !raf && visible && !document.hidden && !paused) raf = requestAnimationFrame(tick);
  }
  function paint() {
    try {
      // O modo centralizado mantém o frasco na esfera sem prender a rolagem.
      draw(frame.width, frame.height, chapter, clock, pan, true);
      frame.hidden = control.hidden = false;
      notas.hidden = frasco.hidden = true;
    } catch {
      stop();
      draw?.liberar();
      draw = null;
      frame.hidden = control.hidden = true;
      notas.hidden = frasco.hidden = false;
    }
  }
  function tick(now) {
    raf = 0;
    if (last && now - last < 31) return schedule();
    const delta = last ? Math.min(0.08, (now - last) / 1000) : 0;
    last = now;
    clock += delta;
    pan += (target - pan) * Math.min(1, 6 * delta);
    paint();
    schedule();
  }
  function resize() {
    if (!draw || !box.clientWidth) return;
    const scale = Math.min(2, devicePixelRatio || 1, 1100 / box.clientWidth);
    const width = Math.round(box.clientWidth * scale * 1.1);
    const height = Math.round(box.clientHeight * scale * 1.1);
    if (frame.width === width && frame.height === height && !frame.hidden) return;
    frame.width = width;
    frame.height = height;
    paint();
  }
  function sync() {
    stop();
    label();
    schedule();
  }
  function ready(img) {
    if (img.decode) return img.decode();
    return new Promise((resolve, reject) => {
      if (img.complete) return img.naturalWidth ? resolve() : reject();
      img.addEventListener('load', resolve, {once:true});
      img.addEventListener('error', reject, {once:true});
    });
  }
  Promise.all([ready(notas), ready(frasco)]).then(() => {
    draw = cenasAmevuri(ctx, {notas, frasco, essencia:box.dataset.esfera}, makeCanvas);
    control.addEventListener('click', () => { paused = !paused; sync(); });
    reduced.addEventListener('change', () => { if (reduced.matches) { paused = true; sync(); } });
    box.addEventListener('pointermove', e => {
      if (paused || e.pointerType !== 'mouse') return;
      const bounds = box.getBoundingClientRect();
      target = 2 * (e.clientX - bounds.left) / bounds.width - 1;
    });
    box.addEventListener('pointerleave', () => { target = 0; });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(box);
    }
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(box);
    else window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('pagehide', stop);
    window.addEventListener('pageshow', sync);
    resize();
    sync();
  }).catch(stop);
})();
