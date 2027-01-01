// Include the main filters in clear text and distinguish less visible changes, including panning.
function mapPngName(view        , input                 , day        , language        , night         ) {
  const params = new URLSearchParams(input);
  params.sort();
  const read = (key        ) => params.get(key) || '';
  const count = (key        ) => (read(key) ? 'n' + read(key) : '');
  const picked = (key        ) => (read(key) === 'none' ? 'plain' : read(key));
  const parts           = ['ftdnastat', view, read('dna') || read('d')];
  if (view === 'world') {
    parts.push(
      read('m'),
      read('v') || 'global',
      read('src'),
      read('l') || read('b'),
      read('ref'),
      read('c'),
      count('n'),
      read('id'),
    );
  } else if (view === 'tree') {
    parts.push(read('branch'), read('src'), read('paint'), read('area'), count('min'), picked('place'));
    if (read('compare') === '1') parts.push(read('other'));
  } else if (view === 'kin') {
    parts.push(read('scope'), picked('from'), read('to') === 'none' ? '' : read('to'), read('years') + 'y', read('line'));
    if (read('omit') === '1') parts.push('omit');
    if (read('upper') === '1') parts.push('upper');
  } else if (view === 'ancient') {
    parts.push(read('culture'), read('group'), picked('site'));
    if (read('off')) parts.push('minus' + read('off').split('.').length);
  } else if (view === 'flow') {
    parts.push(read('pair'), read('km') + 'km', count('min'), picked('at'));
  }
  if (read('names') === '0' || read('labels') === '0') parts.push(read('labels') === '0' ? 'no-labels' : 'no-names');
  const summary = parts
    .map((s) => s.replace(/[^A-Za-z0-9._-]+/g, '-').replace(/^[.-]+|[.-]+$/g, ''))
    .filter(Boolean)
    .join('-')
    .slice(0, 128);
  const state = [view, params.toString(), language, night ? 'dark' : 'light'].join('|');
  let tag = 0;
  for (let i = 0; i < state.length; i++) tag = (Math.imul(31, tag) + state.charCodeAt(i)) >>> 0;
  return summary + '-' + day.slice(0, 10) + '-' + tag.toString(36).padStart(6, '0') + '.png';
}

// Bands live outside the drawing. The SVG and canvas renderers keep their original projections.
function mapPngLines(g                          , value        , width        ) {
  const lines           = [];
  let line = '';
  for (const word of value.trim().split(/\s+/)) {
    if (!word) continue;
    const next = line ? line + ' ' + word : word;
    if (g.measureText(next).width <= width) {
      line = next;
      continue;
    }
    if (line) lines.push(line);
    line = '';
    for (const ch of word) {
      if (line && g.measureText(line + ch).width > width) {
        lines.push(line);
        line = '';
      }
      line += ch;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function mapPngStamp(lang        , now      ) {
  const ru = lang === 'ru';
  const iso = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')];
  return { link: 'ftdnastat.github.io/' + (ru ? 'ru' : 'en') + '/map/', day: iso.join('-'), date: ru ? iso.reverse().join('.') : iso.join('-') };
}

function mapPngFrame(
  w        ,
  compact         ,
  night         ,
  stamp                                ,
  title        ,
  detail        ,
) {
  const g = document.createElement('canvas').getContext('2d') ;
  const margin = Math.round(w * (compact ? 0.042 : 0.031));
  const size = Math.round(w * (compact ? 0.047 : 0.034));
  const small = Math.round(w * (compact ? 0.033 : 0.023));
  const footer = Math.round(w * (compact ? 0.032 : 0.022));
  const font = (size        , weight        ) => weight + ' ' + size + 'px system-ui, sans-serif';
  const inside = w - margin * 2;
  g.font = font(size, 650);
  const heading = mapPngLines(g, 'ftdnastat - ' + title, inside);
  g.font = font(small, 450);
  const meta = mapPngLines(g, detail, inside);
  const headingH = Math.ceil(1.25 * size), metaH = Math.ceil(1.34 * small);
  const pad = Math.round(w * 0.023), gap = meta.length ? Math.ceil(pad / 3) : 0;
  const top = 2 * pad + headingH * heading.length + gap + metaH * meta.length;
  const bottom = 2 * pad + Math.ceil(1.25 * footer);
  const paint = (ctx                          , height        ) => {
    ctx.save();
    ctx.fillStyle = night ? '#143337' : '#e8f4f1';
    ctx.fillRect(0, 0, w, top);
    ctx.fillRect(0, height - bottom, w, bottom);
    ctx.fillStyle = night ? '#f2faf9' : '#142b31';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.font = font(size, 650);
    heading.forEach((s, i) => ctx.fillText(s, margin, pad + (i + 0.5) * headingH));
    ctx.fillStyle = night ? '#c1e0df' : '#36575d';
    ctx.font = font(small, 450);
    meta.forEach((s, i) => ctx.fillText(s, margin, pad + heading.length * headingH + gap + (i + 0.5) * metaH));
    ctx.font = font(footer, 600);
    ctx.fillStyle = night ? '#98e5d7' : '#086354';
    ctx.fillText(stamp.link, margin, height - bottom / 2, inside * 0.68);
    ctx.textAlign = 'right';
    ctx.fillText(stamp.date, w - margin, height - bottom / 2, inside * 0.3);
    ctx.restore();
  };
  return { top, bottom, paint };
}

// Existing world views use v=europe etc. Only the four detail modes and the gallery own the other renderer.
(function mapPage() {
  const tabs = document.getElementById('map-switch') ;
  const links = Array.from(tabs.querySelectorAll                   ('a[data-mode]'));
  const world = document.getElementById('world-host') ;
  const atlas = document.getElementById('atlas-host') ;
  const version = tabs.dataset.script ;
  const failure = document.getElementById('map-load-error') ;
  const originalTitle = document.title;
  let active                    ;
  let current = 0;
  function followAddress() {
    const params = new URLSearchParams(location.hash.slice(1));
    const requested = params.get('v') || '';
    const view = ['tree', 'kin', 'ancient', 'flow', 'overview'].includes(requested) ? requested : 'world';
    // A tab can be opened in a new window. Put the visible label preference in its link, too.
    for (const link of links) {
      if (link.dataset.mode === 'world') continue;
      const next = new URLSearchParams(link.hash.slice(1));
      if (params.get('labels') === '0') next.set('labels', '0');
      else next.delete('labels');
      link.hash = next.toString();
    }
    if (active === view) return;
    const token = ++current;
    active = view;
    const isWorld = view === 'world';
    atlas.hidden = isWorld;
    world.hidden = !isWorld;
    failure.hidden = true;
    if (isWorld) {
      document.documentElement.classList.remove('atlas-expanded');
      document.title = originalTitle;
    }
    for (const link of links) {
      if (link.dataset.mode === view) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    const files = isWorld ? ['world-map-core.js?v=' + version, 'world-map.js?v=' + version] : ['eqearth.js', 'atlas.js?v=' + version];
    const scripts = [window.ftdScript(null, files[0])];
    if (isWorld) scripts.push(window.ftdScript('CompareCore', 'compare-core.js?v=' + version));
    Promise.all(scripts)
      .then(() => window.ftdScript(null, files[1]))
      .catch(() => {
        if (token !== current) return;
        failure.hidden = false;
        world.hidden = atlas.hidden = true;
      });
  }
  tabs.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest                   ('a[data-mode]') : null;
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (link.dataset.mode === active) event.preventDefault();
  });
  window.addEventListener('hashchange', followAddress);
  window.addEventListener('popstate', followAddress);
  window.addEventListener('mapmode', followAddress);
  window.addEventListener('pageshow', followAddress);
  failure.querySelector('button') .onclick = () => location.reload();
  const copy = document.getElementById('map-copy') ;
  const caption = copy.textContent || '';
  let timer = 0;
  copy.onclick = async () => {
    const address = location.href;
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(address);
      else {
        const input = document.createElement('textarea');
        input.value = address;
        input.style.cssText = 'position:fixed;opacity:0;top:0;left:0;font-size:16px';
        document.body.append(input);
        input.select();
        input.setSelectionRange(0, address.length);
        const ok = document.execCommand('copy');
        input.remove();
        if (!ok) throw Error('manual copy');
      }
      copy.textContent = copy.dataset.done || caption;
      clearTimeout(timer);
      timer = window.setTimeout(() => (copy.textContent = caption), 2100);
    } catch {
      window.prompt(caption, address);
    }
  };
  followAddress();
})();
