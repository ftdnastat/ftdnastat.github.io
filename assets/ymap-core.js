// @ts-check
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else Object.assign(root, { YmapCore: factory() });
})(globalThis, function () {
  "use strict";

  // Engine-independent half of the branch migration map: shard decoding, the joined path, smoothing,
  // the animation timeline and date formatting. assets/ymap.js draws it; the build (lib/ymap.js) writes the shards.

  const PRECISION = 1e4;
  const R = 6371.0088;

  /** @param {number[]} a @param {number[]} b */
  function haversine(a, b) {
    const p = Math.PI / 180;
    const h = Math.sin((b[0] - a[0]) * p / 2) ** 2 + Math.cos(a[0] * p) * Math.cos(b[0] * p) * Math.sin((b[1] - a[1]) * p / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  // Google's encoded polyline algorithm, with a configurable precision: [[lat, lng], …]
  /** @param {string} str */
  function decodePolyline(str, precision = PRECISION) {
    const out = [];
    let i = 0, lat = 0, lng = 0;
    const next = () => {
      let shift = 0, result = 0, b;
      do { b = str.charCodeAt(i++) - 63; result |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
      return result & 1 ? ~(result >> 1) : result >> 1;
    };
    while (i < str.length) { lat += next(); lng += next(); out.push([lat / precision, lng / precision]); }
    return out;
  }

  // One branch record: [startDate, startParent, [[node, geometryId, tmrca, label?], …], estFrom?] → joined path;
  // nodes from estFrom on are ftdnastat's estimate, not Discover's (estAt: the path index where the estimate starts).
  // Time is linear in distance along a segment: the dumps' per-point dates deviate from that by 0.04 % of the
  // segment's span at the median and 2 % at worst, so only the node dates are stored.
  /** @param {RouteRecord} rec @param {(id:string)=>string} geom */
  function assemble(rec, geom) {
    const nodes = [];
    /** @type {number[][]} */
    const path = [];
    let t0 = rec[0], base = 0;
    for (const [name, gid, tmrca, label] of rec[2]) {
      const pts = decodePolyline(geom(gid));
      const cum = [0];
      for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + haversine(pts[i - 1], pts[i]));
      const len = cum[cum.length - 1];
      // a segment starts where the previous one ended
      for (let i = path.length ? 1 : 0; i < pts.length; i++) path.push([pts[i][0], pts[i][1], t0 + (tmrca - t0) * (len ? cum[i] / len : 1), base + cum[i]]);
      base += len;
      nodes.push({ name, label: label || null, tmrca, i: path.length - 1 });
      t0 = tmrca;
    }
    const start = path[0], estFrom = rec[3];
    const estAt = estFrom != null && Number.isInteger(estFrom) && estFrom > 0 && estFrom < nodes.length ? nodes[estFrom - 1].i : null;
    return { start: { name: rec[1], tmrca: rec[0], i: 0, lat: start[0], lng: start[1] }, nodes, path, estFrom: estAt == null ? null : estFrom, estAt };
  }

  // Centripetal Catmull-Rom through the path vertices (interpolating: the nodes stay in place).
  // Returns a denser path and the new index of each input vertex.
  /** @param {number[][]} path */
  function smooth(path, stepKm = 8) {
    const lat0 = path.reduce((a, p) => a + p[0], 0) / path.length;
    const k = Math.cos(lat0 * Math.PI / 180);
    const xy = path.map((p) => [p[1] * 111.32 * k, p[0] * 110.57]);
    const n = xy.length;
    if (n < 3) return { path: path.map((p) => p.slice()), index: path.map((_, i) => i) };
    const ext = [[2 * xy[0][0] - xy[1][0], 2 * xy[0][1] - xy[1][1]], ...xy, [2 * xy[n - 1][0] - xy[n - 2][0], 2 * xy[n - 1][1] - xy[n - 2][1]]];
    const out = [], index = [];
    /** @param {number[]} a @param {number[]} b */
    const dist = (a, b) => Math.max(Math.hypot(a[0] - b[0], a[1] - b[1]), 1e-9) ** 0.5;
    /** @param {number[]} a @param {number[]} b @param {number} ta @param {number} tb @param {number} t */
    const lerp = (a, b, ta, tb, t) => { const w = (t - ta) / (tb - ta); return [a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w]; };
    let d = 0;
    for (let i = 0; i < n - 1; i++) {
      const [p0, p1, p2, p3] = [ext[i], ext[i + 1], ext[i + 2], ext[i + 3]];
      const t0 = 0, t1 = t0 + dist(p0, p1), t2 = t1 + dist(p1, p2), t3 = t2 + dist(p2, p3);
      const m = Math.max(1, Math.ceil(haversine(path[i], path[i + 1]) / stepKm));
      index.push(out.length);
      for (let j = 0; j < m; j++) {
        const u = j / m, t = t1 + (t2 - t1) * u;
        const a1 = lerp(p0, p1, t0, t1, t), a2 = lerp(p1, p2, t1, t2, t), a3 = lerp(p2, p3, t2, t3, t);
        const b1 = lerp(a1, a2, t0, t2, t), b2 = lerp(a2, a3, t1, t3, t);
        const c = lerp(b1, b2, t1, t2, t);
        const pt = [c[1] / (110.57), c[0] / (111.32 * k), path[i][2] + (path[i + 1][2] - path[i][2]) * u, 0];
        if (out.length) d += haversine(out[out.length - 1], pt);
        pt[3] = d;
        out.push(pt);
      }
    }
    const last = path[n - 1];
    d += haversine(out[out.length - 1], last);
    index.push(out.length);
    out.push([last[0], last[1], last[2], d]);
    return { path: out, index };
  }

  // Leg k moves node k-1 → k with an eased run, then rests; short hops still get a readable minimum
  const DWELL_START = 0.8, DWELL = 0.6, LEG_MIN = 0.7, LEG_SPAN = 3.2, LEG_REF_KM = 1400;

  /** @param {number[][]} path @param {number[]} nodeIdx */
  function timeline(path, nodeIdx) {
    const legs = [];
    let clock = DWELL_START;
    for (let k = 1; k < nodeIdx.length; k++) {
      const d0 = path[nodeIdx[k - 1]][3], d1 = path[nodeIdx[k]][3];
      const dur = LEG_MIN + LEG_SPAN * Math.pow((d1 - d0) / LEG_REF_KM, 0.6);
      legs.push({ k, a: clock, dur, d0, d1 });
      clock += dur + DWELL;
    }
    return { legs, total: clock };
  }

  /** @param {number} x */
  const ease = (x) => x * x * (3 - 2 * x);

  // tau (seconds on the timeline) → distance travelled and the count of nodes reached (0 = start node only)
  /** @param {ReturnType<typeof timeline>} tl @param {number} tau */
  function stateAt(tl, tau) {
    let d = 0, reached = 0;
    for (const L of tl.legs) {
      if (tau >= L.a + L.dur) { d = L.d1; reached = L.k; continue; }
      d = tau > L.a ? L.d0 + (L.d1 - L.d0) * ease((tau - L.a) / L.dur) : L.d0;
      break;
    }
    return { d, reached };
  }

  // distance along the path → { j: vertex before, lat, lng, t }
  /** @param {number[][]} path @param {number} d */
  function locate(path, d) {
    let lo = 0, hi = path.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (path[m][3] <= d) lo = m; else hi = m; }
    const a = path[lo], b = path[hi], w = b[3] === a[3] ? 0 : Math.min(1, Math.max(0, (d - a[3]) / (b[3] - a[3])));
    return { j: lo, lat: a[0] + (b[0] - a[0]) * w, lng: a[1] + (b[1] - a[1]) * w, t: a[2] + (b[2] - a[2]) * w };
  }

  /** @param {number} n */
  const group = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  // Dates are TMRCA estimates good to centuries: rounded by magnitude. s = { bce, ce, agoYears, agoK } (see i18n)
  /** @param {number} y @param {number} nowYear @param {string} lang @param {Record<string,string>} s */
  function formatYear(y, nowYear, lang, s) {
    const a = Math.abs(y), step = a < 3000 ? 10 : a < 10000 ? 50 : 100;
    const r = Math.round(a / step) * step;
    const era = (y < 0 ? s.bce : s.ce).replace("{n}", group(r));
    const ago = nowYear - y;
    const agoText = ago < 1000
      ? s.agoYears.replace("{n}", group(Math.round(ago / 10) * 10))
      : s.agoK.replace("{n}", (ago / 1000).toFixed(1).replace(".", lang === "ru" ? "," : "."));
    return { era, ago: agoText };
  }

  // Archaeological epochs by calendar year (Near-Eastern/European convention, boundaries are conventional):
  // each entry ends at `to` (exclusive); names and colours come from i18n and CSS (--ep-<key>)
  const EPOCHS = [
    { key: "paleo", to: -10000 }, { key: "meso", to: -8000 }, { key: "neo", to: -4000 }, { key: "chalco", to: -3300 },
    { key: "bronze", to: -1200 }, { key: "iron", to: 500 }, { key: "medieval", to: 1500 }, { key: "modern", to: Infinity },
  ];
  /** @param {number} y */
  const epochAt = (y) => EPOCHS.findIndex((e) => y < e.to);

  // path → runs of consecutive vertices within one epoch, each run sharing its boundary vertex with the next
  // a run also ends where the estimate starts (distance estD along the path): est runs are drawn dashed
  /** @param {number[][]} path */
  function splitByEpoch(path, estD = Infinity) {
    const runs = [];
    let cur = null;
    for (const p of path) {
      const e = epochAt(p[2]), est = p[3] > estD;
      if (!cur || cur.epoch !== e || cur.est !== est) {
        /** @type {{epoch:number, est:boolean, pts:number[][]}} */
        const next = { epoch: e, est, pts: cur ? [cur.pts[cur.pts.length - 1]] : [] };
        runs.push(next); cur = next;
      }
      cur.pts.push(p);
    }
    return runs;
  }

  // Label side per node (0 right, 1 left, 2 above, 3 below): nodes within `near` km of an earlier one take the next free side
  /** @param {{lat:number,lng:number}[]} marks */
  function labelSides(marks, near = 250) {
    /** @type {number[]} */
    const sides = [];
    marks.forEach((m, k) => {
      const used = new Set();
      for (let j = 0; j < k; j++) if (haversine([m.lat, m.lng], [marks[j].lat, marks[j].lng]) < near) used.add(sides[j]);
      sides.push([0, 1, 2, 3].find((x) => !used.has(x)) ?? k % 4);
    });
    return sides;
  }

  // At world scale even distant branches can land on adjacent pixels.
  /**
   * @param {{x:number,y:number,w:number,h:number,offset:number}[]} points
   * @param {number} width
   * @param {number} height
   */
  function endLabels(points, width, height) {
    const gap = 4;
    const visible = points.map(p => p.x >= 0 && p.x <= width && p.y >= 0 && p.y <= height && p.w > 0 && p.h > 0);
    const used = points.filter((_, i) => visible[i]).map(({ x, y, offset }) =>
      [x - 10 + Math.min(0, offset), y - 10, x + 10 + Math.max(0, offset), y + 10]);
    return points.map(({ x, y, w, h }, i) => {
      if (!visible[i] || w + 2 * gap > width || h + 2 * gap > height) return null;
      const xs = [x - w / 2], ys = [y - h / 2];
      for (const [left, top, right, bottom] of used) {
        xs.push(left - w - gap, right + gap);
        ys.push(top - h - gap, bottom + gap);
      }
      let best = null, distance = Infinity;
      for (const l of xs) for (const t of ys) {
        const left = Math.max(gap, Math.min(l, width - gap - w)), top = Math.max(gap, Math.min(t, height - gap - h));
        if (used.some(([a,b,c,d]) => left < c + gap && left + w + gap > a && top < d + gap && top + h + gap > b)) continue;
        const dx = Math.max(left, Math.min(x, left + w)) - x, dy = Math.max(top, Math.min(y, top + h)) - y;
        const score = Math.hypot(dx, dy) + 0.2 * Math.hypot(left + w / 2 - x, top + h / 2 - y);
        if (score < distance) { best = { left, top, dx, dy }; distance = score; }
      }
      if (best) used.push([best.left, best.top, best.left + w, best.top + h]);
      return best;
    });
  }


  // ---- several branches on one map: a shared calendar clock ----

  // Calendar time on the slider: logarithmic in years before `now`. A linear scale would spend nine tenths of the run
  // on the Palaeolithic, where a branch's path has a few long legs; the log keeps every halving of the age equally long.
  const SCALE_TAU = 400, FOCUS_YEARS = 12000, ORIGIN_YEARS = 40000;
  // A branch can end before the Holocene. Keep the final leg of each path in the initial bounds.
  /** @param {number[][]} path @param {number} now */
  function focusPath(path, now) {
    if (path.length <= 2) return path;
    const end = path[path.length - 1][2];
    const cutoff = (end <= now - FOCUS_YEARS ? end : now) - FOCUS_YEARS;
    return path.slice(Math.min(path.length - 2, path.findIndex(p => p[2] >= cutoff)));
  }

  /** @param {RouteTrack[]} routes @param {number} now */
  function routeScale(routes, now) {
    const ends = routes.map(r => r.path[r.path.length - 1][2]);
    const origin = Math.min(now - ORIGIN_YEARS, Math.min(...ends) - FOCUS_YEARS);
    const start = Math.max(Math.min(...routes.map(r => r.path[0][2])), origin, splitYear(routes));
    return timeScale(start, Math.max(...ends), now);
  }
  /** @param {number} y0 @param {number} y1 @param {number} now */
  function timeScale(y0, y1, now, tau = SCALE_TAU) {
    /** @param {number} y */
    const L = (y) => Math.log1p(Math.max(0, now - y) / tau);
    const a = L(y0), span = a - L(y1);
    return {
      toU: (/** @type {number} */ y) => span ? Math.min(1, Math.max(0, (a - L(y)) / span)) : Number(y >= y1),
      toYear: (/** @type {number} */ u) => u === 1 || !span ? y1 : u === 0 ? y0 : now - tau * Math.expm1(a - u * span),
    };
  }

  // dates along a path never go back (a re-estimated node can be older than its predecessor)
  /** @param {number[][]} path */
  function monotonic(path) {
    let t = -Infinity;
    return path.map((p) => { t = Math.max(t, p[2]); return [p[0], p[1], t, p[3]]; });
  }

  // calendar year → where this path's walker stands: hidden before the path starts, parked at the end after it
  /** @param {number[][]} path @param {number} year */
  function locateAt(path, year) {
    const n = path.length;
    if (year < path[0][2]) return { started: false, j: 0, lat: path[0][0], lng: path[0][1], d: 0 };
    if (year >= path[n - 1][2]) { const e = path[n - 1]; return { started: true, j: n - 2, lat: e[0], lng: e[1], d: e[3] }; }
    let lo = 0, hi = n - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (path[m][2] <= year) lo = m; else hi = m; }
    const a = path[lo], b = path[hi], w = b[2] === a[2] ? 0 : (year - a[2]) / (b[2] - a[2]);
    return { started: true, j: lo, lat: a[0] + (b[0] - a[0]) * w, lng: a[1] + (b[1] - a[1]) * w, d: a[3] + (b[3] - a[3]) * w };
  }

  // routes: [{ segs: [{ id, a, b }] }] with a..b the smoothed-path vertex range of each node's geometry.
  // A geometry used by two or more routes is the common trunk: it is drawn once, in a neutral colour;
  // consecutive segments of one route that nobody else uses merge into a single run in the route's own colour.
  /** @param {RouteTrack[]} routes */
  function planRuns(routes) {
    const users = new Map();
    routes.forEach((rt, r) => rt.segs.forEach((s) => { if (!users.has(s.id)) users.set(s.id, new Set()); users.get(s.id).add(r); }));
    // an estimated segment (est, mt tails) never merges with Discover's own path: it is drawn dotted
    /** @type {Map<string, (RouteSpan & {r:number})[]>} */
    const shared = new Map();
    const estIds = new Set();
    /** @type {RouteSpan[][]} */
    const own = routes.map(() => []);
    routes.forEach((rt, r) => rt.segs.forEach((s) => {
      if (users.get(s.id).size > 1) {
        const owners = shared.get(s.id) || [];
        owners.push({ r, a: s.a, b: s.b });
        shared.set(s.id, owners);
        if (s.est) estIds.add(s.id);
      } else {
        const last = own[r][own[r].length - 1];
        if (last && last.b === s.a && !last.est === !s.est) last.b = s.b; else own[r].push(s.est ? { a: s.a, b: s.b, est: true } : { a: s.a, b: s.b });
      }
    }));
    return { shared: [...shared].map(([id, owners]) => (estIds.has(id) ? { id, owners, est: true } : { id, owners })), own };
  }

  // calendar year where the first route leaves the trunk all of them share; -Infinity for a single route
  /** @param {RouteTrack[]} routes */
  function splitYear(routes) {
    if (routes.length < 2) return -Infinity;
    const users = new Map();
    routes.forEach((rt) => new Set(rt.segs.map((s) => s.id)).forEach((id) => users.set(id, (users.get(id) || 0) + 1)));
    const at = routes.map((rt) => { const s = rt.segs.find((x) => users.get(x.id) < routes.length); return s ? rt.path[s.a][2] : Infinity; });
    const y = Math.min(...at);
    return Number.isFinite(y) ? y : -Infinity;
  }

  // share of the vertex range a..b walked at distance d
  /** @param {number[][]} path @param {number} a @param {number} b @param {number} d */
  function fraction(path, a, b, d) {
    const len = path[b][3] - path[a][3];
    return len > 0 ? Math.min(1, Math.max(0, (d - path[a][3]) / len)) : (d >= path[b][3] ? 1 : 0);
  }

  // [lat, lng] points of the range a..b up to `frac` of its length
  /** @param {number[][]} path @param {number} a @param {number} b @param {number} frac */
  function prefix(path, a, b, frac) {
    if (frac <= 0) return [];
    if (frac >= 1) return path.slice(a, b + 1).map((p) => [p[0], p[1]]);
    const target = path[a][3] + (path[b][3] - path[a][3]) * frac, out = [];
    for (let i = a; i <= b; i++) {
      if (path[i][3] <= target) { out.push([path[i][0], path[i][1]]); continue; }
      const p = path[i - 1], q = path[i], w = (target - p[3]) / (q[3] - p[3]);
      out.push([p[0] + (q[0] - p[0]) * w, p[1] + (q[1] - p[1]) * w]);
      break;
    }
    return out;
  }

  // index of the child's path item where it leaves the parent's path (the deepest parent node it passes through)
  /** @param {string[]} parentNames @param {string[]} childNames */
  function forkAt(parentNames, childNames) {
    for (let i = parentNames.length - 1; i >= 0; i--) {
      const j = childNames.indexOf(parentNames[i]);
      if (j >= 0) return j;
    }
    return 0;
  }

  // the path item where the last item's letter first appears (R-M207 for R-Z94, H for H1a); 0 when that is the last item
  /** @param {string} name */
  const letterOf = (name) => (name.includes("-") ? name.split("-")[0] : (name.match(/^[A-Z]+/) || [""])[0]);
  /** @param {string[]} names */
  function letterAt(names) {
    const letter = letterOf(names[names.length - 1]);
    const k = letter ? names.slice(1).findIndex((n) => letterOf(n) === letter) + 1 : 0;
    return k > 0 && k < names.length - 1 ? k : 0;
  }

  // seconds on a route's timeline when the walker stands at item k (0 = the start node)
  /** @param {ReturnType<typeof timeline>} tl @param {number} k */
  const reachedAt = (tl, k) => (k > 0 && tl.legs[k - 1] ? tl.legs[k - 1].a + tl.legs[k - 1].dur : 0);

  // polygons of a MultiPolygon worth fitting the camera to: at least `share` of the largest one's area and within `km`
  // of its bounding box, so the Azores or French Guiana stay highlighted without pulling the view across the ocean
  /** @param {{coordinates:number[][][][]}} geometry */
  function mainPolygons(geometry, share = 0.1, km = 2000) {
    /** @param {number[][][]} poly */
    const area = (poly) => {
      const r = poly[0], k = Math.cos(r.reduce((a, c) => a + c[1], 0) / r.length * Math.PI / 180);
      let s = 0;
      for (let i = 0, j = r.length - 1; i < r.length; j = i++) s += (r[j][0] - r[i][0]) * (r[j][1] + r[i][1]);
      return Math.abs(s / 2) * k;
    };
    if (!geometry.coordinates.length) return [];
    const areas = geometry.coordinates.map(area), max = Math.max(...areas);
    const big = geometry.coordinates[areas.indexOf(max)][0];
    const lo = [Math.min(...big.map((c) => c[1])), Math.min(...big.map((c) => c[0]))], hi = [Math.max(...big.map((c) => c[1])), Math.max(...big.map((c) => c[0]))];
    /** @param {number[][][]} poly */
    const near = (poly) => {
      const r = poly[0], c = [r.reduce((a, p) => a + p[1], 0) / r.length, r.reduce((a, p) => a + p[0], 0) / r.length];
      return haversine(c, [Math.min(hi[0], Math.max(lo[0], c[0])), Math.min(hi[1], Math.max(lo[1], c[1]))]) <= km;
    };
    return geometry.coordinates.filter((p, i) => areas[i] === max || (areas[i] >= max * share && near(p)));
  }

  // lon/lat polygons of an outline file { p: [[ring, hole…], …] } (rings are encoded polylines) → GeoJSON MultiPolygon
  /** @param {{p:string[][]}} file @param {number} precision */
  function outlineGeoJson(file, precision) {
    return { type: "MultiPolygon", coordinates: file.p.map((poly) => poly.map((ring) => decodePolyline(ring, precision).map(([lat, lng]) => [lng, lat]))) };
  }

  // Douglas-Peucker on screen points with fixed ends; a closed ring measures from its first point
  /** @param {number[][]} pts @param {number} tol @returns {number[][]} */
  function simplifyScreen(pts, tol) {
    if (pts.length < 3) return pts;
    const keep = new Uint8Array(pts.length);
    keep[0] = keep[pts.length - 1] = 1;
    const stack = [[0, pts.length - 1]];
    while (stack.length) {
      const [i, j] = /** @type {number[]} */ (stack.pop());
      const [ax, ay] = pts[i], dx = pts[j][0] - ax, dy = pts[j][1] - ay, L = Math.hypot(dx, dy) || 1;
      let best = 0, at = -1;
      for (let k = i + 1; k < j; k++) { const d = dx || dy ? Math.abs((pts[k][0] - ax) * dy - (pts[k][1] - ay) * dx) / L : Math.hypot(pts[k][0] - ax, pts[k][1] - ay); if (d > best) { best = d; at = k; } }
      if (best > tol) { keep[at] = 1; stack.push([i, at], [at, j]); }
    }
    return pts.filter((_, k) => keep[k]);
  }

  // Catmull-Rom through the kept points: the bends of a simplified path read as one smooth move
  // `lead` is the point before the first one: a branch leaves the fork along the trunk
  /** @param {number[][]} xy @param {number[] | null} [lead] */
  /** @param {number[][]} xy @param {number[] | null} [lead] */
  const curve = (xy, lead) => {
    /** @param {number} v */
    const f = (v) => v.toFixed(1);
    let out = "M" + f(xy[0][0]) + " " + f(xy[0][1]);
    for (let k = 0; k < xy.length - 1; k++) {
      const p0 = k ? xy[k - 1] : lead || xy[0], p1 = xy[k], p2 = xy[k + 1], p3 = xy[Math.min(xy.length - 1, k + 2)];
      out += "C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]);
    }
    return out;
  };

  /** @param {number[]} p @param {number[]} a @param {number[]} b */
  function closestOnLeg(p, a, b) {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
    return [a[0] + t * dx, a[1] + t * dy];
  }

  // Erase the excursion when the new leg crosses or returns within a few display pixels of an earlier leg.
  /** @param {number[][]} points @param {number} tolerance */
  function eraseLoops(points, tolerance) {
    /** @type {number[][]} */
    const kept = [];
    const near = (/** @type {number[]} */ a, /** @type {number[]} */ b) => Math.hypot(a[0] - b[0], a[1] - b[1]) <= tolerance;
    for (const end of points) {
      const start = kept[kept.length - 1];
      for (let i = 0; i + 2 < kept.length; i++) {
        const a = kept[i], b = kept[i + 1];
        const dx = b[0] - a[0], dy = b[1] - a[1], ex = end[0] - start[0], ey = end[1] - start[1];
        const det = dx * ey - dy * ex;
        const sx = start[0] - a[0], sy = start[1] - a[1];
        const t = (sx * ey - sy * ex) / det, u = (sx * dy - sy * dx) / det;
        let join;
        if (det && t >= 0 && t <= 1 && u >= 0 && u <= 1) join = [a[0] + t * dx, a[1] + t * dy];
        else {
          const foot = closestOnLeg(end, a, b);
          if (near(foot, end)) join = foot;
          else if (near(a, closestOnLeg(a, start, end))) join = a;
          else if (near(b, closestOnLeg(b, start, end))) join = b;
        }
        if (!join) continue;
        kept.length = i + 1;
        if (!near(a, join) && !near(join, end)) kept.push(join);
        break;
      }
      // An immediate reversal along the preceding leg has no intervening segment to cross.
      if (kept.length >= 2) {
        const a = kept[kept.length - 2], b = kept[kept.length - 1];
        if (near(a, closestOnLeg(a, b, end)) || near(end, closestOnLeg(end, a, b))) kept.pop();
      }
      if (!kept.length || kept[kept.length - 1][0] !== end[0] || kept[kept.length - 1][1] !== end[1]) kept.push(end);
    }
    return kept;
  }

  /** @param {string} pageSlug */
  function summaryBucket(pageSlug) {
    let hash = 0;
    for (const c of pageSlug) hash = Math.imul(hash, 31) + c.charCodeAt(0);
    return hash & 127;
  }

  return { eraseLoops, curve, simplifyScreen, summaryBucket, mainPolygons, forkAt, letterAt, reachedAt, SCALE_TAU, timeScale, focusPath, routeScale, monotonic, locateAt, planRuns, splitYear, fraction, prefix, outlineGeoJson, PRECISION, haversine, decodePolyline, assemble, smooth, timeline, stateAt, locate, formatYear, group, EPOCHS, epochAt, splitByEpoch, labelSides, endLabels };
});
