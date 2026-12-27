(function () {
  'use strict';

  const svgNS = 'http://www.w3.org/2000/svg';
  const center = 180;
  const tau = Math.PI * 2;
  const mounted = new WeakMap();
  let instance = 0;

  // Mesha through Meena. Each drawing uses a small pen-coordinate grid.
  const signs = [
    'M0 11 C-2 8 -5 5 -5 0 C-5 -4 -8 -7 -11 -5 C-14 -3 -12 2 -9 2 C-7 2 -7 0 -8 -1 M0 11 C2 8 5 5 5 0 C5 -4 8 -7 11 -5 C14 -3 12 2 9 2 C7 2 7 0 8 -1 M-5 0 Q0 -4 5 0 M-2 7 Q0 9 2 7',
    'M-7 -3 C-12 -3 -14 -7 -13 -10 C-11 -6 -8 -7 -5 -5 Q0 -8 5 -5 C8 -7 11 -6 13 -10 C14 -7 12 -3 7 -3 C8 3 5 5 4 9 Q0 12 -4 9 C-5 5 -8 3 -7 -3 Z M-4 1 L-3 2 M4 1 L3 2 M-2 7 H2',
    'M-4 -6 A3 3 0 1 1 -10 -6 A3 3 0 1 1 -4 -6 M10 -6 A3 3 0 1 1 4 -6 A3 3 0 1 1 10 -6 M-13 3 Q-11 -2 -7 -2 Q-2 -2 0 4 Q2 -2 7 -2 Q11 -2 13 3 M-7 -2 L-8 10 M7 -2 L8 10 M-12 10 H-4 M4 10 H12',
    'M-8 1 Q-13 0 -12 -6 L-9 -4 L-8 -8 Q-5 -5 -7 -2 M8 1 Q13 0 12 -6 L9 -4 L8 -8 Q5 -5 7 -2 M-8 3 C-8 -4 8 -4 8 3 C8 9 -8 9 -8 3 Z M-8 3 L-12 5 L-13 8 M-6 6 L-9 9 L-9 11 M8 3 L12 5 L13 8 M6 6 L9 9 L9 11 M-3 0 V-1 M3 0 V-1',
    'M-5 -7 Q-3 -11 0 -8 Q5 -10 6 -6 Q11 -6 10 -2 Q14 1 10 4 Q11 9 6 9 Q3 13 0 10 Q-4 13 -6 9 Q-11 9 -10 5 Q-14 3 -11 -1 Q-13 -6 -8 -6 Q-8 -10 -5 -7 Z M-5 -4 Q0 -2 5 -4 L5 2 Q3 7 0 8 Q-3 7 -5 2 Z M-3 0 H-2 M2 0 H3 M-1 3 H1',
    'M-3 -6 A3 3 0 1 1 -9 -6 A3 3 0 1 1 -3 -6 M-7 -3 Q-10 1 -10 9 Q-3 12 3 9 Q-2 5 -3 0 L1 3 L7 1 M-8 -3 Q-12 -5 -10 -9 Q-6 -13 -2 -8 M7 7 Q6 0 11 -7 M8 2 Q4 1 5 -2 Q8 -2 8 2 M9 -1 Q13 -2 13 -5 Q10 -5 9 -1',
    'M0 -10 V9 M-6 10 H6 M-11 -5 Q-6 -8 0 -5 Q6 -2 11 -5 M-8 -6 L-13 3 H-3 Z M8 -4 L3 5 H13 Z M-13 3 Q-8 9 -3 3 M3 5 Q8 11 13 5',
    'M-5 1 C-2 -3 3 -2 6 2 C9 5 13 3 12 -1 C11 -5 7 -5 7 -8 L10 -9 M-5 1 Q-2 6 2 5 Q5 5 6 2 M-1 -1 Q1 1 1 5 M3 0 L3 4 M-5 0 L-8 -3 L-11 -3 Q-14 -6 -11 -8 L-10 -5 L-7 -7 Q-6 -4 -8 -3 M-5 3 L-8 5 L-11 5 Q-14 7 -12 10 L-10 7 L-7 9 Q-6 7 -8 5',
    'M-10 -10 Q11 -9 10 10 M-10 -10 L-4 4 L10 10 M-9 10 L10 -9 M4 -8 L10 -9 L9 -3 M-9 5 L-9 10 L-4 10',
    'M-13 -2 Q-9 -9 -3 -3 Q0 1 5 1 Q10 1 10 -4 Q7 -7 4 -5 Q5 -10 10 -10 Q15 -9 13 -3 Q12 6 4 7 Q-3 7 -7 3 L-13 2 L-9 0 Z M-8 -2 H-7 M-4 5 Q-5 10 0 10 L1 7 M3 7 Q5 10 8 8',
    'M-6 -8 Q0 -10 6 -8 L5 -4 C13 0 11 10 4 10 H-4 C-11 10 -13 0 -5 -4 Z M-6 -8 Q0 -6 6 -8 M-5 -4 Q0 -2 5 -4 M-9 2 Q-5 -1 0 2 Q5 5 9 2 M-9 6 Q-5 3 0 6 Q5 9 9 6',
    'M-12 -4 Q-7 -10 1 -5 L6 -8 L5 -2 L6 1 L1 -1 Q-7 4 -12 -4 Z M12 5 Q7 11 -1 6 L-6 9 L-5 3 L-6 0 L-1 2 Q7 -3 12 5 Z M-8 -5 H-7 M8 4 H7'
  ];

  function html(tag, className, parent) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    parent.append(node);
    return node;
  }

  function svg(tag, attributes, parent) {
    const node = document.createElementNS(svgNS, tag);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    parent.append(node);
    return node;
  }

  function words(parent, te, en, svgAttributes) {
    for (const [lang, value] of [['te', te], ['en', en]]) {
      const node = svgAttributes
        ? svg('text', { ...svgAttributes, class: lang, 'aria-hidden': 'true' }, parent)
        : html('span', lang, parent);
      node.setAttribute('lang', lang);
      node.textContent = value ?? '';
    }
  }

  function point(radius, angle) {
    return [center + radius * Math.cos(angle), center + radius * Math.sin(angle)];
  }

  function sector(angle, halfWidth, inner, outer) {
    const start = angle - halfWidth;
    const end = angle + halfWidth;
    return `M${point(outer, start)} A${outer},${outer} 0 0 1 ${point(outer, end)} L${point(inner, end)} A${inner},${inner} 0 0 0 ${point(inner, start)} Z`;
  }

  function addStyle() {
    if (document.getElementById('jw-widget-style')) return;
    const style = html('style', '', document.head);
    style.id = 'jw-widget-style';
    style.textContent = `
      .jw-widget { container-type:inline-size; width:100%; max-width:1400px; margin-inline:auto; color:#fff1d6; font:400 1rem/1.55 Anek, sans-serif; }
      .jw-widget *, .jw-widget *::before, .jw-widget *::after { box-sizing:border-box; }
      html:not([data-lang="en"]) .jw-widget .en, html[data-lang="en"] .jw-widget .te { display:none; }
      .jw-layout { display:grid; align-items:center; min-width:0; border-radius:clamp(16px,4cqw,36px); background:radial-gradient(ellipse at 30% 30%,#28204b 0%,#14132e 53%,#0d1026 100%); box-shadow:inset 0 0 0 1px #bc8b4e55,0 12px 32px #0b08233a; }
      .jw-sky { display:block; width:100%; height:auto; aspect-ratio:1; overflow:hidden; }
      .jw-sector { fill:#30264b; fill-opacity:.82; stroke:#d6a866; stroke-opacity:.56; stroke-width:.7; }
      .jw-sector.jw-even { fill:#211e40; }
      .jw-sector.jw-related { fill:#51405e; stroke:#cf9f63; stroke-opacity:.9; }
      .jw-sector.jw-selected { fill:#624369; stroke:#ffd795; stroke-opacity:1; stroke-width:1.25; }
      .jw-sign { fill:none; stroke:#f4c57c; stroke-width:1.3; stroke-linecap:round; stroke-linejoin:round; }
      .jw-name { fill:#fff4df; font:500 11.5px Anek, sans-serif; text-anchor:middle; }
      .jw-planet-name { paint-order:stroke; stroke:#17132e; stroke-width:2px; stroke-linejoin:round; }
      .jw-control { cursor:pointer; outline:none; touch-action:manipulation; }
      .jw-control:focus-visible .jw-focus { stroke:#ffedb1; stroke-width:1.6; }
      .jw-control:hover .jw-focus { stroke:#e6c185; }
      .jw-focus { fill:none; stroke:transparent; pointer-events:none; }
      .jw-orb-halo { fill:currentColor; opacity:.42; }
      .jw-orb-ring { fill:none; stroke:currentColor; opacity:0; }
      .jw-control.jw-related .jw-orb-ring { opacity:.72; }
      .jw-control.jw-selected .jw-orb-ring { stroke:#ffe2a6; opacity:1; stroke-width:1.35; }
      .jw-panel { min-width:0; margin:0 clamp(12px,4cqw,40px) clamp(12px,4cqw,40px); padding:clamp(16px,4cqw,40px); border:1px solid #bd925f80; border-radius:clamp(14px,3cqw,26px); background:linear-gradient(145deg,#2b2246,#181731 76%); box-shadow:0 12px 35px #07081e4d; overflow-wrap:anywhere; }
      .jw-title { margin:0; color:#ffdda1; font:400 clamp(1.7rem,5cqw,3rem)/1.2 Rama, Anek, sans-serif; }
      .jw-facts { display:flex; flex-wrap:wrap; gap:.45rem; margin:.85rem 0 0; }
      .jw-chip { display:inline-flex; flex-wrap:wrap; gap:0 .4em; min-width:0; padding:.25em .65em; border:1px solid #bc925e70; border-radius:1rem; background:#181630; font-size:.9rem; }
      .jw-chip-label { color:#e7b97c; }
      .jw-about { margin:1rem 0; white-space:pre-line; }
      .jw-link { display:inline-flex; align-items:center; gap:.65em; min-height:44px; max-width:100%; padding:.48em .95em; border:1px solid #f6cb8a; border-radius:2rem; background:linear-gradient(135deg,#ffdda1,#dca760); color:#251835; font-weight:650; text-decoration:none; }
      .jw-link::after { content:''; flex:none; width:.43em; height:.43em; border-top:2px solid; border-right:2px solid; transform:rotate(45deg); }
      .jw-link:hover { background:#ffe5b3; }
      .jw-link:focus-visible { outline:2px solid #fff0c4; outline-offset:3px; }
      @container (min-width:740px) {
        .jw-layout { grid-template-columns:minmax(0,1.55fr) minmax(0,1fr); }
        .jw-panel { margin:clamp(16px,3cqw,40px) clamp(16px,3cqw,40px) clamp(16px,3cqw,40px) 0; padding:clamp(16px,2.8cqw,40px); }
      }
    `;
  }

  window.JWheel = function JWheel(el, data) {
    mounted.get(el)?.();
    addStyle();

    const prefix = `jw-${++instance}-`;
    const root = html('div', 'jw-widget', el);
    const layout = html('div', 'jw-layout', root);
    const sky = svg('svg', { class: 'jw-sky', viewBox: '0 0 360 360', role: 'group' }, layout);
    const panel = html('div', 'jw-panel', layout);
    const details = html('div', 'jw-details', panel);
    details.setAttribute('aria-live', 'polite');
    details.setAttribute('aria-atomic', 'true');
    const link = html('a', 'jw-link', panel);
    words(link, 'మరింత తెలుసుకోండి', 'Read more');

    const defs = svg('defs', {}, sky);
    function gradient(name, attributes, stops) {
      const paint = svg('radialGradient', { id: prefix + name, ...attributes }, defs);
      for (const [offset, color, opacity] of stops) {
        svg('stop', { offset, 'stop-color': color, 'stop-opacity': opacity }, paint);
      }
      return `url(#${prefix}${name})`;
    }

    const skyPaint = gradient('sky', {}, [['0%', '#382951', 1], ['66%', '#1e193b', 1], ['100%', '#14132d', 0]]);
    const shine = gradient('shine', { cx: '.31', cy: '.27', r: '.76' }, [['0%', '#fffaf0', 1], ['42%', '#fff6d5', .32], ['72%', '#110d27', .05], ['100%', '#110d27', .71]]);
    const sunPaint = gradient('sun', { cy: '.38' }, [['0%', '#fff5cc', 1], ['48%', '#ffd184', 1], ['100%', '#c5673f', 1]]);
    const sunHalo = gradient('sun-halo', {}, [['0%', '#ffd996', .6], ['44%', '#f8ad61', .35], ['100%', '#f3a654', 0]]);
    const blur = svg('filter', { id: prefix + 'blur', x: '-75%', y: '-75%', width: '250%', height: '250%' }, defs);
    svg('feGaussianBlur', { stdDeviation: '3' }, blur);
    const soft = `url(#${prefix}blur)`;

    const decor = svg('g', { 'aria-hidden': 'true', 'pointer-events': 'none' }, sky);
    svg('circle', { cx: center, cy: center, r: 180, fill: skyPaint }, decor);
    let seed = 37;
    function random() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    for (let i = 0; i < 125; i++) {
      const [x, y] = point(179 * Math.sqrt(random()), random() * tau);
      const size = .35 + random() * .6;
      svg('circle', { cx: x, cy: y, r: size, fill: i % 3 ? '#d4ccfa' : '#ffd99a', opacity: .24 + random() * .58 }, decor);
    }
    for (const [x, y] of [[26, 33], [326, 36], [337, 305], [36, 321], [142, 119], [219, 232], [235, 146], [122, 215]]) {
      svg('path', { d: `M${x} ${y - 3} q.5 2.5 3 3 q-2.5 .5 -3 3 q-.5 -2.5 -3 -3 q2.5 -.5 3 -3Z`, fill: '#ffe4a8', opacity: .72 }, decor);
    }
    for (const [radius, opacity] of [[173, .48], [170, .37], [113, .49], [101, .27], [76, .34], [45, .22]]) {
      svg('circle', { cx: center, cy: center, r: radius, fill: 'none', stroke: '#deb477', opacity, 'stroke-width': .65 }, decor);
    }
    for (let i = 0; i < 27; i++) {
      const angle = -Math.PI / 2 - i * tau / 27;
      svg('path', { d: `M${point(i % 3 ? 106 : 103, angle)} L${point(111, angle)}`, stroke: '#e9bf82', opacity: i % 3 ? .61 : .9, 'stroke-width': i % 3 ? .8 : 1.1, 'stroke-linecap': 'round' }, decor);
    }

    const thread = svg('g', { 'aria-hidden': 'true', 'pointer-events': 'none', fill: 'none' }, sky);
    const glow = svg('path', { stroke: '#ffc770', 'stroke-width': 5, filter: soft }, thread);
    const line = svg('path', { stroke: '#ffe5a5', 'stroke-width': 1.15, opacity: .93 }, thread);
    const rashiRing = svg('g', {}, sky);
    const planetRing = svg('g', {}, sky);

    const sun = svg('g', { transform: `translate(${center} ${center})`, 'aria-hidden': 'true', 'pointer-events': 'none' }, sky);
    svg('circle', { r: 28, fill: sunHalo }, sun);
    for (let i = 0; i < 12; i++) {
      svg('path', { d: i % 2 ? 'M0 -13 V-16' : 'M0 -13 V-19', transform: `rotate(${i * 30})`, stroke: '#f6c47f', opacity: .8, 'stroke-linecap': 'round' }, sun);
    }
    svg('circle', { r: 10, fill: sunPaint, stroke: '#ffdf9d', 'stroke-width': .65 }, sun);
    svg('path', { d: 'M-5 3 Q0 10 5 3 Z M0 1 C-4 1 1 -4 0 -6 C5 -2 3 0 0 1 Z', fill: '#713b42' }, sun);

    let selectedKind = 'rashi';
    let selectedIndex = 0;
    let connectedRashi = 0;

    function control(parent, kind, index) {
      const node = svg('g', { class: 'jw-control', role: 'button', tabindex: '0', 'aria-pressed': 'false' }, parent);
      node.addEventListener('click', () => select(kind, index));
      node.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
          event.preventDefault();
          if (!event.repeat) select(kind, index);
        }
      });
      return node;
    }

    const rashis = data.rashis.map((rashi, index) => {
      const angle = -Math.PI / 2 - index * tau / 12;
      const node = control(rashiRing, 'rashi', index);
      const shape = sector(angle, tau / 24 - .012, 116, 168);
      const tile = svg('path', { class: `jw-sector${index % 2 ? '' : ' jw-even'}`, d: shape }, node);
      svg('path', { class: 'jw-focus', d: shape }, node);
      const anchor = svg('g', { transform: `translate(${point(143, angle)})`, 'pointer-events': 'none' }, node);
      const upright = svg('g', {}, anchor);
      svg('path', { class: 'jw-sign', d: signs[index], transform: 'translate(0 -8)' }, upright);
      words(upright, rashi.te, rashi.en, { class: '', y: 17, 'text-anchor': 'middle' });
      upright.classList.add('jw-name');
      return { angle, node, tile, upright };
    });

    const planets = data.planets.map((planet, index) => {
      const angle = -Math.PI / 2 + index * tau / 9;
      const node = control(planetRing, 'planet', index);
      node.setAttribute('transform', `translate(${point(76, angle)})`);
      node.style.color = '#e9aa80';
      if (planet.colour) node.style.color = planet.colour;
      const upright = svg('g', {}, node);
      svg('circle', { r: 21, fill: 'transparent' }, upright);
      svg('circle', { class: 'jw-orb-halo', cy: -4, r: 13, filter: soft, 'pointer-events': 'none' }, upright);
      svg('circle', { cy: -4, r: 9.5, fill: 'currentColor', 'pointer-events': 'none' }, upright);
      svg('circle', { cy: -4, r: 9.5, fill: shine, stroke: '#fff6dd', 'stroke-opacity': .55, 'stroke-width': .6, 'pointer-events': 'none' }, upright);
      svg('circle', { class: 'jw-orb-ring', cy: -4, r: 12.5, 'pointer-events': 'none' }, upright);
      svg('circle', { class: 'jw-focus', r: 20 }, upright);
      const label = svg('g', { class: 'jw-name jw-planet-name', 'pointer-events': 'none' }, upright);
      words(label, planet.short_te || planet.te, planet.short_en || planet.en, { y: 18 });
      return { angle, node, upright };
    });

    let rashiTurn = 0;
    let planetTurn = 0;

    function updateThread() {
      const fromAngle = rashis[connectedRashi].angle + rashiTurn;
      const toAngle = planets[data.rashis[connectedRashi].lord].angle + planetTurn;
      const [x, y] = point(116, fromAngle);
      const [orbX, orbY] = point(76, toAngle);
      const [controlX, controlY] = point(97, fromAngle);
      const [endX, endY] = point(99, toAngle);
      const path = `M${x} ${y} C${controlX} ${controlY},${endX} ${endY - 2},${orbX} ${orbY - 4}`;
      glow.setAttribute('d', path);
      line.setAttribute('d', path);
    }

    function chip(parent, labelTe, labelEn, valueTe, valueEn) {
      const item = html('span', 'jw-chip', parent);
      words(html('span', 'jw-chip-label', item), labelTe, labelEn);
      words(html('span', 'jw-chip-value', item), valueTe, valueEn);
    }

    function select(kind, index) {
      selectedKind = kind;
      selectedIndex = index;
      const isRashi = kind === 'rashi';
      if (isRashi) {
        connectedRashi = index;
      } else if (data.rashis[connectedRashi].lord !== index) {
        const ruled = data.rashis.findIndex((rashi) => rashi.lord === index);
        if (ruled !== -1) connectedRashi = ruled;
      }
      const lordIndex = data.rashis[connectedRashi].lord;
      rashis.forEach(({ node, tile }, i) => {
        const selected = isRashi && i === index;
        tile.classList.toggle('jw-selected', selected);
        tile.classList.toggle('jw-related', !selected && i === connectedRashi);
        node.setAttribute('aria-pressed', String(selected));
      });
      planets.forEach(({ node }, i) => {
        const selected = !isRashi && i === index;
        node.classList.toggle('jw-selected', selected);
        node.classList.toggle('jw-related', i === lordIndex);
        node.setAttribute('aria-pressed', String(selected));
      });
      updateThread();

      const item = isRashi ? data.rashis[index] : data.planets[index];
      const content = document.createDocumentFragment();
      words(html('h2', 'jw-title', content), item.te, item.en);
      const facts = html('div', 'jw-facts', content);
      if (isRashi) {
        const lord = data.planets[item.lord];
        chip(facts, 'అధిపతి', 'Lord', lord.te, lord.en);
        chip(facts, 'తత్త్వం', 'Element', item.element_te, item.element_en);
      } else {
        chip(facts, 'దేవత', 'Deity', item.deity_te, item.deity_en);
        chip(facts, 'వారం', 'Day', item.day_te, item.day_en);
      }
      words(html('p', 'jw-about', content), item.about.te, item.about.en);
      details.replaceChildren(content);
      link.setAttribute('href', `#/${selectedKind}/${selectedIndex}`);
    }

    function labelControls() {
      const language = document.documentElement.dataset.lang === 'en' ? 'en' : 'te';
      sky.setAttribute('aria-label', language === 'en' ? 'Jyotisha wheel' : 'జ్యోతిష చక్రం');
      rashis.forEach(({ node }, i) => node.setAttribute('aria-label', data.rashis[i][language]));
      planets.forEach(({ node }, i) => node.setAttribute('aria-label', data.planets[i][language]));
    }

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let hovered = false;
    let visible = !('IntersectionObserver' in window);
    let frame = null;
    let previous = null;

    function animate(time) {
      frame = null;
      if (previous !== null) {
        const elapsed = Math.min(time - previous, 50);
        rashiTurn = (rashiTurn - elapsed * tau / 260000) % tau;
        planetTurn = (planetTurn + elapsed * tau / 195000) % tau;
        const rashiDegrees = rashiTurn * 360 / tau;
        const planetDegrees = planetTurn * 360 / tau;
        rashiRing.setAttribute('transform', `rotate(${rashiDegrees} ${center} ${center})`);
        planetRing.setAttribute('transform', `rotate(${planetDegrees} ${center} ${center})`);
        for (const { upright } of rashis) upright.setAttribute('transform', `rotate(${-rashiDegrees})`);
        for (const { upright } of planets) upright.setAttribute('transform', `rotate(${-planetDegrees})`);
        updateThread();
      }
      previous = time;
      syncMotion();
    }

    function syncMotion() {
      if (visible && root.isConnected && !motion.matches && !hovered && !root.contains(document.activeElement)) {
        if (frame === null) frame = window.requestAnimationFrame(animate);
      } else {
        if (frame !== null) window.cancelAnimationFrame(frame);
        frame = null;
        previous = null;
      }
    }

    root.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'touch') {
        hovered = true;
        syncMotion();
      }
    });
    root.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'touch') {
        hovered = false;
        syncMotion();
      }
    });
    root.addEventListener('focusin', syncMotion);
    root.addEventListener('focusout', () => queueMicrotask(syncMotion));
    motion.addEventListener('change', syncMotion);

    const languageObserver = new MutationObserver(labelControls);
    languageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });
    const visibilityObserver = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncMotion();
    }) : null;
    visibilityObserver?.observe(root);

    const destroy = () => {
      languageObserver.disconnect();
      visibilityObserver?.disconnect();
      motion.removeEventListener('change', syncMotion);
      root.remove();
      syncMotion();
      mounted.delete(el);
    };
    mounted.set(el, destroy);
    labelControls();
    select('rashi', 0);
    syncMotion();
    return destroy;
  };
})();
