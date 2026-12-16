// The links are ordinary anchors until the optional animation has loaded.
(() => {
  const links = Array.from(document.querySelectorAll('.home-nav a'));
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 380;
  const star = 'M0 -1C.24 -.18 .18 -.24 1 0 .18 .24 .24 .18 0 1 -.24 .18 -.18 .24 -1 0 -.18 -.24 -.24 -.18 0 -1Z';
  // Angle, distance from the arrow, radius, start and end of each twinkle.
  const sparks = [[-138,15,3.8,.07,.63],[140,14,2.65,.18,.72],
                  [63,14,3.25,.31,.85],[-49,16,4.35,.47,.98],
                  [-102,17,1.8,.34,.8],[14,16,1.7,.54,.91]];
  const icon = `<svg class="nav-arrow" aria-hidden="true" focusable="false"
    width="20" height="20" viewBox="-10 -10 20 20" xmlns="http://www.w3.org/2000/svg">
    <g class="trail" opacity="0">
      <path d="M-10 -2C-7 -13.3 8.6 -14 10 0C6.5 -11.8 -6.8 -11.8 -10 -2Z"/>
      <path opacity=".6" d="M-6.7 10.8Q-15 6 -12 -3Q-13.6 5 -6.7 10.8Z"/>
      <path transform="translate(10 0) scale(2.4)" d="${star}"/>
      <circle cx="-10.3" cy="3.1" r=".75"/>
    </g>
    <g class="stars" opacity="0">${sparks.map((_,i) =>
      `<path class="${i===1 || i===3 ? 'glint' : 'spark'}" d="${star}"/>`).join('')}</g>
    <path d="M-2.55 -5.05L2.5 0 -2.55 5.05" fill="none" stroke="currentColor"
      stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
  const clamp = x => Math.max(0, Math.min(1, x));
  const ease = x => x * x * (3 - 2 * x);
  function pose(svg, t) {
    const [trail, stars, arrow] = svg.children;
    // Pull slightly back, turn once, then spring towards the destination.
    const wind = ease(clamp(t / .12));
    const turn = ease(clamp((t - .12) / .72));
    const push = ease(clamp((t - .7) / .23));
    const size = 1 + .2 * Math.sin(Math.PI * t);
    const angle = -16 * wind + 376 * turn;
    const dx = -wind + turn + 3.2 * push - .8 * ease(clamp((t - .93) / .07));
    const intensity = ease(clamp((t-.03)/.21)) * (1 - ease(clamp((t-.57)/.32)));
    arrow.setAttribute('transform', `translate(${dx} 0) rotate(${angle}) scale(${size})`);
    trail.setAttribute('opacity', intensity);
    trail.setAttribute('transform', `rotate(${angle-12}) scale(${.75 + .25*intensity})`);
    stars.setAttribute('opacity', 1);
    sparks.forEach(([a, r, radius, from, to], i) => {
      const u = clamp((t - from) / (to - from));
      const k = Math.sin(Math.PI * u);
      const phi = (a - 18 + 30*u) * Math.PI / 180;
      const d = r * (.6 + .53 * (1 - (1-u)**2));
      const x = Math.cos(phi)*d, y = Math.sin(phi)*d;
      const path = stars.children[i];
      path.setAttribute('opacity', Math.min(1, k * 2));
      path.setAttribute('transform', `translate(${x} ${y}) rotate(${45*u-15}) scale(${radius*k})`);
    });
  }

  let pending = null;
  function cancel() {
    if (!pending) return;
    const { frame, timer, link, svg } = pending;
    pending = null;
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    link.classList.remove('is-turning');
    pose(svg, 0);
  }
  function play(link) {
    cancel();
    const svg = link.querySelector('.nav-arrow');
    const run = { link, svg };
    pending = run;
    link.classList.add('is-turning');
    function finish() {
      if (run !== pending) return;
      cancel();
      window.location.assign(link.href);
    }
    const start = performance.now();
    function draw(now) {
      if (run !== pending) return;
      const t = clamp((now - start) / duration);
      if (t >= 1) return finish();
      pose(svg, t);
      run.frame = requestAnimationFrame(draw);
    }
    // Still follow the link if a background tab suspends animation frames.
    run.timer = setTimeout(finish, duration + 60);
    run.finish = finish;
    run.frame = requestAnimationFrame(draw);
  }
  for (const link of links) {
    link.insertAdjacentHTML('beforeend', icon);
    link.classList.add('has-arrow');
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
          event.shiftKey || event.altKey || link.hasAttribute('download') ||
          (link.target && link.target !== '_self') || motion.matches ||
          typeof requestAnimationFrame !== 'function') return;
      if (pending && pending.link === link) {
        cancel();
        return;
      }
      event.preventDefault();
      play(link);
    });
  }
  window.addEventListener('pagehide', cancel);
  window.addEventListener('popstate', cancel);
  window.addEventListener('hashchange', cancel);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') cancel(); });
  document.addEventListener('click', e => {
    if (pending && e.target.closest('a') && !pending.link.contains(e.target)) cancel();
  }, true);
  motion.addEventListener?.('change', () => { if (motion.matches) pending?.finish(); });
})();
