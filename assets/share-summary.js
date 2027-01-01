// @ts-check
import { imageBrand, svgPng, showImageActions } from "./image-export.js?share=1";

const ink = "#14202b",
  muted = "#4f5b67",
  paper = "#f2f4f6",
  blue = "#2a78d6",
  grey = "#c3c9cf";
const SUMMARY_TREE_LEVELS = 2;
const originColors = [blue, "#eb6834", "#1baf7a", grey];
/** @param {unknown} value */
const esc = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c] || c);
/** @param {number} x @param {number} y @param {number} w @param {number} h @param {string} color */
const rect = (x, y, w, h, color) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}"/>`;
/** @param {number} x @param {number} y @param {unknown} value @param {number} size */
const text = (x, y, value, size, color = ink, weight = 400, anchor = "start", family = "system-ui,sans-serif") =>
  `<text x="${x}" y="${y}" fill="${color}" font-family="${family}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${esc(value)}</text>`;
/** @param {number} y */
const rule = (y) => rect(64, y, 952, 2, "#d9dee4");
/** @param {number} x @param {number} y @param {number} r @param {string} fill */
const circle = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
/** @template {keyof SummaryFiles} K @param {K} url */
const json = url => /** @type {Promise<SummaryFiles[K]>} */ (window.ftdJson(url));

/** @template {keyof SummaryLibraries} K @param {K} name @param {string} file */
const library = (name, file) => /** @type {Promise<SummaryLibraries[K]>} */ (window.ftdScript(name, file));

// Simplify in PNG pixels before drawing the same Catmull-Rom curve as the poster globe.
/** @param {SummaryLibraries["YmapCore"]} core @param {SummaryLeg[]} legs @param {number} worldWidth @param {number} unitsPerPixel */
function routeInk(core, legs, worldWidth, unitsPerPixel) {
  const runs = [];
  /** @type {SummaryLeg | undefined} */
  let run;
  for (const { pts, estimated, earlier } of legs) {
    for (const [i, pt] of pts.entries()) {
      const prev = run?.pts.at(-1);
      const same = prev && prev[0] === pt[0] && prev[1] === pt[1];
      if (!run || !prev || run.estimated !== estimated || run.earlier !== earlier || (!i && !same) || Math.abs(pt[0] - prev[0]) > worldWidth / 2) {
        run = { estimated, earlier, pts: [pt] };
        runs.push(run);
      } else if (!same) run.pts.push(pt);
    }
  }
  /** @type {SummaryPoint[]} */
  const kept = [];
  const svg = runs.filter(r => r.pts.length > 1).map(r => {
    const points = core.eraseLoops(core.simplifyScreen(r.pts, unitsPerPixel * 3), unitsPerPixel * 4);
    if (points.length < 2) return "";
    const d = core.curve(points);
    if (!r.earlier) kept.push(...points);
    return '<path d="' + d + '" fill="none" stroke="' + ink + '" stroke-width="' + (r.earlier ? 2.5 : 4) + '" stroke-linecap="round" stroke-linejoin="round" opacity="' + (r.earlier ? .38 : .9) + '" vector-effect="non-scaling-stroke"' +
      (r.estimated ? ' stroke-dasharray="6 6"' : "") + '/>';
  }).join("");
  return { svg, onRoute: (/** @type {SummaryPoint} */ pt) => kept.some(([x, y]) => Math.hypot(x - pt[0], y - pt[1]) <= unitsPerPixel * 4) };
}

/** @param {string} slug @param {string} lang @param {SummaryWorld} world @param {SummaryOrigin[]} countries */
async function migration(slug, lang, world, countries) {
  const [root, shard, core, projection] = await Promise.all([
    json("/data/ymap-root.json"),
    json(`/data/ymap/${slug}.json`),
    library("YmapCore", "ymap-core.js?v=3"),
    library("EqEarth", "eqearth.js"),
  ]);
  const route = core.assemble(shard.b, (/** @type {string} */ id) => shard.g[id] || root.g[id]);
  const nodes = [route.start, ...route.nodes];
  const pts = route.path.map(([lat, lon]) => projection.toMap(world.proj, lon, lat));
  const stops = nodes.map(n => ({ ...n, pt: pts[n.i] }));
  const letterRoot = stops.find(n => inLetter(n.name, slug)) || stops[stops.length - 1];
  const end = stops[stops.length - 1];
  const frame = routeFrame(world, countries, [letterRoot.pt, end.pt]);
  const base = atlas(world, countries);
  const lines = routeInk(core, [
    { pts: pts.slice(0, letterRoot.i + 1), earlier: true },
    { pts: pts.slice(letterRoot.i) },
  ], world.w, frame.width / 952);
  const pins = branchPins(stops.slice(stops.indexOf(letterRoot)), frame, lines.onRoute);
  const dates = pins.stops
    .map((s, i) => {
      const absolute = Math.abs(s.tmrca);
      const step = absolute < 100 ? 1 : absolute < 3000 ? 10 : absolute < 10000 ? 50 : 100;
      const year = Math.max(1, Math.round(absolute / step) * step);
      const era = s.tmrca < 0 ? (lang === "ru" ? " до н. э." : " BCE") : (lang === "ru" ? " н. э." : " CE");
      const x = 72 + 318 * i;
      return text(x, 705, s.name + " · " + year.toLocaleString(lang) + era, 20, muted);
    })
    .join("");
  return `<svg x="64" y="278" width="952" height="394" viewBox="${frame.box}" overflow="hidden" preserveAspectRatio="xMidYMid meet">
    <rect x="-2000" y="-2000" width="5000" height="5000" fill="#e7eef5"/>${base}
    ${lines.svg}${pins.svg}</svg>${dates}`;
}

/** @param {BranchSummary} d @param {string} lang @param {SummaryWorld} world @param {string} pageSlug */
async function smallMigration(d, lang, world, pageSlug) {
  const [core, projection] = await Promise.all([library("YmapCore", "ymap-core.js?v=3"), library("EqEarth", "eqearth.js")]);
  const shard = await json(`/data/summary-routes/${d.kind}-${core.summaryBucket(pageSlug)}.json`);
  const end = shard.ends[d.title] || d.title;
  if (!shard.legs[end]) return null;
  /** @type {string | null} */
  let at = end;
  const seen = new Set(), legs = [];
  while (at && !seen.has(at)) {
    seen.add(at);
    /** @type {[string | null, string, 1?]} */
    const [parent, shape, estimated] = shard.legs[at];
    const geo = core.decodePolyline(shape, 100);
    const pts = geo.map(([lat, lon]) => projection.toMap(world.proj, lon, lat));
    const name = d.kind === "mt" ? at.replace(/^@/, "") : at;
    legs.push({ name, pts, pt: pts[pts.length - 1], estimated: Boolean(estimated) });
    at = parent;
  }
  legs.reverse();
  const rootIndex = legs.findIndex(n => inLetter(n.name, d.title));
  const visible = rootIndex < 0 ? legs.slice(-1) : legs.slice(rootIndex);
  const frame = routeFrame(world, d.rows, [visible[0].pt, visible[visible.length - 1].pt]);
  const lines = routeInk(core, legs.map((leg, i) => ({ ...leg, earlier: rootIndex < 0 || i <= rootIndex })), world.w, frame.width / 952);
  const pins = branchPins(visible, frame, lines.onRoute);
  const map = viewport(64, 278, 952, 394, frame.box, rect(-2000, -2000, 5000, 5000, "#e7eef5") +
    atlas(world, d.rows) + lines.svg + pins.svg);
  const routeEnd = visible.slice(1).filter(n => n.pts.length > 1).at(-1)?.name;
  const hasEstimate = visible.some(n => n.estimated && n.pts.length > 1);
  const ru = lang === "ru";
  const estimatedEnd = Boolean(shard.legs[end][2]);
  const source = estimatedEnd ? (ru ? "оценка ftdnastat" : "ftdnastat estimate") : "FTDNA Discover";
  const endpoint = end + " · " + source;
  const note = routeEnd && routeEnd !== d.title ? (ru ? "Путь до " : "Route to ") + routeEnd :
    end !== d.title ? (ru ? "Точка предка" : "Ancestor’s location") : "";
  const caption = [note, hasEstimate && (ru ? "Пунктир — оценка пути" : "Dashes mark the estimated route")].filter(Boolean).join(" · ");
  return { map: map + text(64, 702, endpoint, 23, ink, 600) + text(64, 731, caption, 20, muted),
    route: true, heading: ru ? "Где могли жить предки" : "Where ancestors may have lived" };
}

/** @param {number} x @param {number} y @param {number} w @param {number} h @param {string|null} box @param {string} body */
function viewport(x, y, w, h, box, body) {
  return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${box}">${body}</svg>`;
}

/** @param {SummaryWorld} world @param {SummaryOrigin[]} rows */
function countryGroups(world, rows) {
  /** @type {Map<string | null | undefined, string[]>} */
  const groups = new Map(rows.filter(r => r[2]).map(r => [r[2], []]));
  /** @type {string[]} */
  const land = [];
  const unassigned = [];
  for (const unit of world.units) {
    if (unit.id === "x-ru-ua") { unassigned.push(unit.d); continue; }
    const group = groups.get(unit.id) || groups.get(world.parents?.[unit.id]);
    (group || land).push(unit.d);
  }
  return { groups, land, unassigned };
}

/** @param {SummaryWorld} world @param {SummaryOrigin[]} rows */
function atlas(world, rows) {
  const { groups, land, unassigned } = countryGroups(world, rows);
  /** @param {string[]|undefined} paths @param {string} fill */
  const paint = (paths, fill) => paths?.length ? '<path d="' + esc(paths.join(" ")) + '" fill="' + fill + '"/>' : "";
  const hatch = '<defs><pattern id="summary-unassigned" width="3" height="3" patternUnits="userSpaceOnUse"><rect width="3" height="3" fill="#d5dbe1"/><path d="M0 3L3 0" stroke="#9ba6af" stroke-width=".6"/></pattern></defs>';
  return hatch + paint(unassigned, "url(#summary-unassigned)") + paint(land, "#d5dbe1") + rows.map((r, i) => paint(groups.get(r[2]), originColors[i])).join("") +
    '<path d="' + esc(world.borders) + '" fill="none" stroke="' + paper + '" stroke-width=".7" vector-effect="non-scaling-stroke"/>';
}

/** @param {string} name @param {string} branch */
function inLetter(name, branch) {
  const letter = branch[0].toUpperCase();
  return name.includes("-") ? name.split("-")[0] === letter : name.match(/^[A-Z]+/)?.[0] === letter;
}

/** @param {SummaryWorld} world @param {SummaryOrigin[]} rows @param {SummaryPoint[]} pts */
function routeFrame(world, rows, pts) {
  const extent = countryExtent(world, rows, pts);
  const xs = extent.map(p => p[0]), ys = extent.map(p => p[1]);
  const left = Math.min(...xs), right = Math.max(...xs), top = Math.min(...ys), bottom = Math.max(...ys);
  const width = Math.max(32, (right - left) * 1.12, (bottom - top) * 1.12 * 952 / 394);
  const height = width * 394 / 952;
  const x = (left + right - width) / 2, y = (top + bottom - height) / 2;
  return { width, height, x, y, box: [x, y, width, height].join(" ") };
}

// Place labels in final PNG pixels, even when the map fits a whole continent.
/** @template {SummaryPin} T @param {T[]} nodes @param {ReturnType<typeof routeFrame>} frame @param {(p: SummaryPoint) => boolean} onRoute */
function branchPins(nodes, frame, onRoute) {
  const scale = 952 / frame.width;
  const screen = (/** @type {T} */ n) => [(n.pt[0] - frame.x) * scale, (n.pt[1] - frame.y) * scale];
  const first = nodes[0], last = nodes[nodes.length - 1];
  const stops = [...new Set([first, last])];
  const [a, b] = [screen(first), screen(last)];
  let middle, best = 80;
  for (const n of nodes.slice(1, -1)) {
    const [x, y] = screen(n);
    if (x < 15 || x > 937 || y < 15 || y > 379 || !onRoute(n.pt)) continue;
    const distance = Math.min(Math.hypot(x - a[0], y - a[1]), Math.hypot(x - b[0], y - b[1]));
    if (distance > best) { middle = n; best = distance; }
  }
  if (middle) stops.splice(1, 0, middle);
  /** @type {{l:number,t:number,w:number}[]} */
  const boxes = [];
  let svg = "";
  for (const n of stops) {
    const [x, y] = screen(n);
    const w = n.name.length * 9 + 12, h = 22;
    const offsets = [[12, -h-4], [12, 4], [-w-12, -h-4], [-w-12, 4], [12, -2*h-4], [12, h+4]];
    svg += circle(x, y, 6, "white") + circle(x, y, 4, ink);
    for (const [dx, dy] of offsets) {
      const l = Math.max(2, Math.min(950 - w, x + dx)), t = Math.max(2, Math.min(392 - h, y + dy));
      if (boxes.some(r => l < r.l + r.w && l + w > r.l && t < r.t + h && t + h > r.t)) continue;
      boxes.push({ l, t, w });
      svg += '<text x="' + (l + 5) + '" y="' + (t + 16) + '" font-family="system-ui,sans-serif" font-weight="650" font-size="15" fill="' + ink + '" stroke="white" stroke-width="3" paint-order="stroke">' + esc(n.name) + '</text>';
      break;
    }
  }
  return { stops, svg: '<g transform="translate(' + frame.x + ' ' + frame.y + ') scale(' + (1 / scale) + ')">' + svg + '</g>' };
}

// A point inside the coloured area keeps a large country in view even when its bounding box spans oceans.
/** @param {SummaryWorld} world @param {SummaryOrigin[]} rows @param {SummaryPoint[]} anchors */
function countryExtent(world, rows, anchors) {
  const extent = anchors.slice(), large = [];
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.style.cssText = "position:absolute;left:-10000px";
  document.body.append(svg);
  try {
    for (const paths of countryGroups(world, rows).groups.values()) {
      if (!paths.length) continue;
      const shape = document.createElementNS("http://www.w3.org/2000/svg", "path");
      shape.setAttribute("d", paths.join(" "));
      svg.append(shape);
      const box = shape.getBBox();
      if (Math.max(box.width, box.height * 952 / 394) > world.w * 0.18) large.push({ shape, box });
      else extent.push([box.x, box.y], [box.x + box.width, box.y + box.height]);
    }
    const center = extent.length ? [0, 1].map(i => {
      const values = extent.map(p => p[i]);
      return (Math.min(...values) + Math.max(...values)) / 2;
    }) : [world.w / 2, world.h / 2];
    for (const { shape, box } of large) {
      let closest, best = Infinity;
      const probe = svg.createSVGPoint();
      for (let i = 0; i < 32; i++) {
        probe.x = box.x + box.width * (i + 0.5) / 32;
        for (let j = 0; j < 20; j++) {
          probe.y = box.y + box.height * (j + 0.5) / 20;
          const distance = Math.hypot(probe.x - center[0], probe.y - center[1]);
          if (distance < best && shape.isPointInFill(probe)) {
            best = distance;
            closest = [probe.x, probe.y];
          }
        }
      }
      const point = closest || [shape.getPointAtLength(0).x, shape.getPointAtLength(0).y];
      const pad = world.w * 0.012;
      extent.push([point[0] - pad, point[1] - pad], [point[0] + pad, point[1] + pad]);
    }
  } finally { svg.remove(); }
  return extent;
}

/** @param {SummaryWorld} world @param {SummaryOrigin[]} rows */
function branchMap(world, rows) {
  if (!rows.some(r => r[2] && world.units.some(u => u.id === r[2] || world.parents?.[u.id] === r[2]))) return "";
  return viewport(64, 275, 952, 394, routeFrame(world, rows, []).box, atlas(world, rows));
}

/** @param {string} lang @param {SummaryBase} base */
async function similarityArt(lang, base) {
  const fig = document.getElementById("sim-y");
  if (!fig) return null;
  await window.ftdSimilarityReady;
  const svg = fig.querySelector("svg");
  if (!svg) return null;
  const source = fig.querySelector('script[type="application/json"]');
  if (!source?.textContent) return null;
  /** @type {{top:string[], kind?:string, sim:Record<string, number>}} */
  const data = JSON.parse(source.textContent);
  const hues = ["#cdddef", "#a5c2e3", "#7da8d8", "#508bc9", "#1f66bd"];
  /** @type {Record<string, string>} */
  const fills = { msf: ink, mnone: "none", mna: "#e6eaee", msm: "url(#few)" };
  hues.forEach((color, i) => {
    fills["m" + (i + 1)] = color;
  });
  const hatch =
    '<pattern id="few" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#e6eaee"/><path d="M0 0v4" stroke="#b6c1cd" stroke-width="1"/></pattern>';
  const paths = [...svg.querySelectorAll("path.u")]
    .map((path) => {
      const key = [...path.classList].find((cls) => cls in fills);
      return `<path d="${esc(path.getAttribute("d"))}" fill="${fills[key || "mna"]}" stroke="#fff" stroke-width=".38" vector-effect="non-scaling-stroke"/>`;
    })
    .join("");
  return {
    map: viewport(510, 99, 515, 226, svg.dataset.summaryView || svg.getAttribute("viewBox"), "<defs>" + hatch + "</defs>" + paths),
    closest: data.top.slice(0, 3).map(/** @returns {[string, number]} */ (id) => [base.names[id]?.[lang === "ru" ? 0 : 1] || id, data.sim[id] / (data.kind ? 10 : 1)]),
  };
}

/** @param {CountrySummary} d @param {string} lang */
async function countryArt(d, lang) {
  const [ring, base, ...datasets] = await Promise.all([
    library("TreeRing", "tree-ring.js"),
    json("/data/map-base.json"),
    ...d.groups.map((g) => json(`/data/${d.slug}.${g.kind}.json`)),
  ]);
  // Older cached map-base files predate the palette.
  const palette = base.letters || (await json("/data/world-map.json")).letters;
  const host = document.createElement("div");
  host.style.cssText = "position:absolute;left:-10000px;color-scheme:light;width:1000px";
  document.body.appendChild(host);
  try {
    const groups = datasets.map((/** @type {SummaryDataset} */ data, i) => {
      const kind = d.groups[i].kind,
        letters = palette[kind];
      /** @param {string} k */
      const slot = (k) => {
        const n = letters.indexOf(k);
        return n >= 0 && n < 20 ? n + 1 : 0;
      };
      let family = "";
      /** @type {NonNullable<SummaryDataset["tree"]>} */
      const tree = data.tree?.length ? data.tree : data.l1.map(({ k, v }) => ({ name: k, n: v, depth: 0 }));
      const rows = tree
        .filter((r) => r.depth < SUMMARY_TREE_LEVELS)
        .map((r) => {
          if (!r.depth) family = (r.name.match(/^[A-Z]+/) || [""])[0];
          return { depth: r.depth, k: r.name, label: r.label || r.shown || r.name, cls: "c" + slot(family), v: r.n / data.n };
        });
      const other = lang === "ru" ? "прочие" : "other";
      const art = ring.svgOf(rows, SUMMARY_TREE_LEVELS, { other, title: d.title, pctRound: (/** @type {number} */ v) => Math.round(100 * v) + "%" });
      return { art: ring.standalone(art, host), leaders: d.groups[i].leaders, n: data.n, kind };
    });
    return { groups, similarity: await similarityArt(lang, base) };
  } finally {
    host.remove();
  }
}

/** @param {number} cx @param {number} cy @param {number} r @param {[string,number,string][]} rows @param {number} total */
function donut(cx, cy, r, rows, total) {
  let offset = 0;
  return rows
    .map(([, value, color]) => {
      const part = (value / total) * 100,
        start = offset;
      offset += part;
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${r * 0.45}" pathLength="100" stroke-dasharray="${part} ${100 - part}" transform="rotate(${-90 + 3.6 * start} ${cx} ${cy})"/>`;
    })
    .join("");
}

/** @param {BranchSummary | CountrySummary} d @param {string} lang @param {URL} url @param {Awaited<ReturnType<typeof countryArt>>|BranchArt} art @param {Window["ftdShareLimits"]} limits */
function makeCard(d, lang, url, art, limits) {
  /** @param {string} ru @param {string} en */
  const tr = (ru, en) => (lang === "ru" ? ru : en);
  /** @param {number|null} n */
  const num = (n) => n == null ? "—" : n.toLocaleString(lang);
  /** @param {number} k @param {number} n */
  const pct = (k, n) => (k / n).toLocaleString(lang, { style: "percent", maximumFractionDigits: n < limits.SMALL_N ? 0 : 1 });
  const mono = "monospace",
    swatch = /** @param {number} x @param {number} y @param {string} c */ (x, y, c) => `<rect x="${x}" y="${y}" width="18" height="18" rx="3" fill="${c}"/>`;
  let body = rect(0, 0, 1080, 1350, paper);
  body +=
    imageBrand(56, 41, 48).outerHTML +
    text(1020, 72, d.groups ? tr("ГЕОГРАФИЯ", "GEOGRAPHY") : d.kind === "mt" ? tr("мтДНК", "mtDNA") : tr("Y-ДНК", "Y-DNA"), 21, muted, 500, "end", mono);
  const measure = document.createElement("canvas").getContext("2d");
  if (!measure) throw new Error("Canvas 2D");
  measure.font = "700 86px system-ui,sans-serif";
  const titleSize = Math.min(86, Math.floor((86 * (d.groups ? 435 : 355)) / measure.measureText(d.title).width));
  body += text(54, 193, d.title, titleSize, ink, 700);
  if (d.groups && "groups" in art) {
    if (art.similarity) {
      body += text(57, 240, tr("Сходство по Y-ДНК · из 100", "Y-DNA score out of 100"), 26, muted);
      art.similarity.closest.forEach(([name, value], i) => {
        const y = 279 + i * 33;
        body += text(57, y, name, 25, ink, 550) + text(440, y, value.toFixed(1).replace(".", lang === "ru" ? "," : "."), 24, blue, 650, "end");
      });
      body +=
        art.similarity.map +
        text(1020, 346, tr("Темнее синий — ближе состав Y-линий", "Darker blue · more similar Y lineages"), 21, muted, 400, "end");
      body += text(
        1020,
        373,
        tr("Чёрный — выбранное место · штриховка — мало данных", "Black · selected place    Hatched · small sample"),
        17,
        muted,
        400,
        "end",
      );
    }
    art.groups.forEach((g, i) => {
      const x = 54 + i * 496;
      body += rect(x - 12, 393, 479, 730, "#fff");
      body += text(
        x,
        438,
        g.kind === "y" ? tr("Отцовские линии", "Paternal lines") : tr("Материнские линии", "Maternal lines"),
        36,
        ink,
        700,
      );
      body += text(
        x,
        474,
        (g.kind === "y" ? tr("Y-ДНК", "Y-DNA") : tr("мтДНК", "mtDNA")) + " · n = " + num(g.n),
        25,
        muted,
        500,
        "start",
        mono,
      );
      body += viewport(x + 18, 475, 424, 424, "0 0 1000 1000", g.art);
      if (g.leaders?.length) {
        body += text(x, 925, tr("Чаще всего в выборке", "Most frequent in the sample"), 23, muted);
        g.leaders.forEach(({ name, share }, j) => {
          const y = 972 + j * 46;
          body += text(x, y, name, 28, ink, 600) + text(x + 446, y, share, 28, ink, 550, "end");
        });
      }
      if (g.kind === "y" && d.yRate) {
        body += text(x, 1107, tr("Образцов на 100 тыс. мужчин", "Kits per 100,000 men") + " · " + d.yRate, 23, muted);
      }
    });
    const paternal = d.groups.find((g) => g.kind === "y");
    if (d.finding && paternal) {
      const f = d.finding;
      body += rule(1130) + text(55, 1181, f.name, 37, ink, 700);
      body += text(
        55,
        1225,
        tr("Доля в местной Y-выборке", "Share in the local Y sample") +
          " · " +
          pct(f.n, paternal.n) +
          "   ·   " +
          tr("Отношение к мировой доле FTDNA", "Relative to the worldwide FTDNA share") +
          " · ×" +
          f.ratio.toLocaleString(lang, { maximumFractionDigits: 1 }),
        24,
        muted,
      );
    }
  } else if (!d.groups && "map" in art) {
    if (d.lineage?.length > 1) {
      body += text(423, 112, d.kind === "mt" ? tr("Путь по мт-дереву FTDNA", "Path in the FTDNA mt tree") : tr("Путь по Y-дереву FTDNA", "Path in the FTDNA Y tree"), 23, muted, 550);
      const lines = [];
      let line = "";
      measure.font = "500 20px monospace";
      for (const name of d.lineage) {
        const next = line ? line + " → " + name : name;
        if (line && measure.measureText(next).width > 590) {
          lines.push(line);
          line = "→ " + name;
        } else {
          line = next;
        }
      }
      lines.push(line);
      if (lines.length > 3) lines.splice(1, lines.length - 2, "…");
      lines.forEach((value, i) => {
        body += text(423, 144 + i * 27, value, 20, blue, 500, "start", mono);
      });
    }
    body += text(
      58,
      248,
      art.heading || (art.route
        ? tr("Путь предков по модели FTDNA Discover", "Ancestral route in the FTDNA Discover model")
        : tr("География образцов ветки", "Reported origins of branch samples")),
      33,
      muted,
    );
    body += art.map || text(56, 477, tr("Нет географических данных для карты", "No mapped origins available"), 31, muted);
    if (!art.route && art.map)
      body += text(
        1016,
        716,
        tr("Цвета стран и регионов — в диаграмме ниже", "Country and region colours match the chart below"),
        22,
        muted,
        400,
        "end",
      );
    body += text(56, 788, tr("Происхождение образцов", "Reported sample origins"), 41, ink, 700);
    /** @type {[string, number, string][]} */
    const rows = d.rows.map(([label, k], i) => [label, k, originColors[i]]);
    const rest = d.n - rows.reduce((sum, r) => sum + r[1], 0);
    if (rest > 0) rows.push([tr("Остальные", "Other"), rest, grey]);
    if (!d.n) body += text(56, 900, tr("Происхождение образцов неизвестно", "No reported sample origins"), 30, muted);
    if (d.n) body +=
      donut(228, 970, 124, rows, d.n) +
      text(228, 973, num(d.n), 37, ink, 650, "middle") +
      text(228, 1004, tr("с известной", "reported"), 20, muted, 400, "middle") +
      text(228, 1029, tr("географией", "origins"), 20, muted, 400, "middle");
    if (rows.length) body += text(826, 835, tr("Китов · % в ветке", "Kits · % of branch"), 20, muted, 500, "end") +
      text(1020, 835, tr("В выборке региона", "% of local sample"), 20, muted, 500, "end");
    rows.forEach(([label, k, color], i) => {
      const y = 885 + i * 62;
      const total = art.regionTotals?.[d.rows[i]?.[2] || label];
      const local = i < d.rows.length && total != null && total >= k && total > 0
        ? (k / total < 0.001 ? "<" + pct(1, 1000) : (k / total).toLocaleString(lang, { style: "percent", maximumFractionDigits: 1 }))
        : "—";
      measure.font = "600 26px system-ui";
      const size = Math.min(26, 26 * 252 / Math.max(1, measure.measureText(label).width));
      body +=
        swatch(395, y - 18, color) +
        text(422, y, label, size, ink, 600) +
        text(826, y, k < limits.SMALL_K ? num(k) + tr(" из ", " of ") + num(d.n) : num(k) + "  ·  " + pct(k, d.n), 25, muted, 400, "end") +
        text(1020, y, local, 25, ink, 550, "end");
    });
    if (d.age) {
      const [mean, lo, hi] = d.age.map((v) => (v == null ? null : Math.round(v / 100) * 100));
      body +=
        rule(1130) +
        text(56, 1181, tr("Общий предок", "Common ancestor") + " · " + num(mean) + tr(" лет назад", " years ago"), 37, ink, 700);
      body += text(
        56,
        1224,
        (lo != null && hi != null ? tr("Диапазон оценки", "Estimated range") + " · " + num(lo) + "–" + num(hi) + "     " : "") +
          "FTDNA Discover",
        24,
        muted,
      );
    }
  }
  body += text(56, 1280, "FamilyTreeDNA · " + (d.source ? d.source + " " : d.kind === "mt" ? "mt " : "Y ") + d.date + (d.groups ? "  /  mt " + d.mtDate : ""), 22, muted);
  body += text(56, 1320, url.host + url.pathname + url.hash, 25, blue, 500, "start", mono);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">${body}</svg>`;
}

/** @param {BranchSummary | CountrySummary} [d] @param {{shareHash?: string, signal?: AbortSignal, onClose?: () => void}} [dialog] @param {HTMLElement} button */
export async function openSummary(button, d = JSON.parse(button.dataset.summary ?? ""), dialog = {}) {
  const lang = document.documentElement.lang;
  /** @type {HTMLLinkElement | null} */
  const canonical = document.querySelector('link[rel="canonical"]');
  const url = new URL(canonical?.href || location.href);
  url.hash = dialog.shareHash || d.anchor || "";
  if (!window.ftdJson) await import("/assets/page-data.js");
  const limits = window.ftdShareLimits;
  /** @type {BranchArt | Awaited<ReturnType<typeof countryArt>> | null} */
  let art;
  if (d.groups) {
    art = await countryArt(d, lang);
  } else {
    const totals = d.source === "Mitotree"
      ? json("/data/mito-region-totals.json")
      : json("/data/compare-index.json").then(rows => Object.fromEntries(rows.filter(r => r.t === "c").map(r => [r.id, r[d.kind]])));
    const [world, regionTotals] = await Promise.all([json("/assets/map-world.json"), totals.catch(() => null)]);
    let route = "";
    if (d.route) {
      try {
        route = await migration(d.route, lang, world, d.rows);
      } catch (error) {
        console.warn("share-summary: route unavailable", error);
      }
    }
    let small = null;
    if (d.anchor?.startsWith("#b-")) {
      try {
        small = await smallMigration(d, lang, world, url.pathname.split("/")[3] || "");
      } catch (error) {
        console.warn("share-summary: small branch route unavailable", error);
      }
    }
    art = { ...(small || { route, map: route || branchMap(world, d.rows) }), regionTotals };
  }
  if (dialog.signal?.aborted) return;
  const blob = await svgPng(makeCard(d, lang, url, art, limits), 1080, 1350);
  await showImageActions(button, blob, { title: d.title, filename: d.slug + ".png", lang, url, ...dialog });
}
