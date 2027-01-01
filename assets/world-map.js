// @ts-check
// The world map with modes (/map/): every country and region coloured by the mode the form picks; state in the hash.
(function () {
  "use strict";
  const fig = document.getElementById("wmap"), blobEl = document.getElementById("wmap-data"), mapForm = /** @type {WorldForm | null} */ (document.querySelector(".wm-form"));
  const C = window.WorldMapCore;
  if (!fig || !blobEl || !mapForm || !C) return;
  const form = mapForm;
  const world = document.getElementById("world-host");
  /** @type {{s:Record<string,string>,names:Record<string,string>,modes:Record<string,string>,lang:string,revision:string}} */
  const S = JSON.parse(blobEl.textContent);
  const frame = /** @type {HTMLElement} */ (fig.querySelector(".cmap-frame")), cap = /** @type {HTMLElement} */ (fig.querySelector(".cmap-cap")), legendEl = /** @type {HTMLElement} */ (fig.querySelector(".wm-legend")), qEl = /** @type {HTMLElement} */ (document.querySelector(".wm-q"));
  const NS = "http://www.w3.org/2000/svg";
  /** @template {keyof SVGElementTagNameMap} K @param {K} tag @param {SvgAttrs} attrs */
  const el = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, String(attrs[k])); return e; };
  /** @param {string} s @param {Record<string,string|number>} v */
  const fmt = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => (k in v ? String(v[k]) : m));
  /** @param {number} x */
  const nf = (x) => x.toLocaleString(S.lang === "ru" ? "ru-RU" : "en-US");
  /** @param {number} x */
  const pf = (x, d = 0) => { const s = (100 * x).toFixed(d); return (S.lang === "ru" ? s.replace(".", ",") : s) + "%"; };
  /** @param {number} x */
  const df = (x, d = 2) => { const s = x.toFixed(d); return S.lang === "ru" ? s.replace(".", ",") : s; };
  const SEQ = [15, 32, 50, 70, 100].map((p) => "color-mix(in srgb,var(--acc) " + p + "%,var(--surface))");
  /** @param {number} sign @param {number} step */
  const div = (sign, step) => "color-mix(in srgb," + (sign > 0 ? "var(--s2)" : "var(--s7)") + " " + [28, 45, 62, 80, 100][step] + "%,var(--surface))";
  /** @param {number} i */
  const CAT = (i) => (i >= 0 && i < 20 ? "var(--s" + (i + 1) + ")" : "var(--s0)");
  /** @param {number} v @param {number[]} edges */
  const binOf = (v, edges) => { const i = edges.findIndex((e) => v <= e); return i < 0 ? edges.length : i; };

  Promise.all([/** @type {Promise<MapGeometry>} */ (window.ftdJson("/assets/map-world.json")), fetch("/data/world-map.json?v=" + S.revision).then((r) => r.json())]).then((/** @type {[MapGeometry, WorldData]} */ [geo, D]) => {
    if (!S.revision || D.revision !== S.revision) throw Error("Stale map data");
    const units = new Map(D.units.map((u) => [u.s, u]));
    /** @param {string} id */
    const isSub = (id) => { const u = units.get(id); return Boolean(u?.p || geo.parents?.[id]); };
    // "places of ancestors": the same units with geographic project counts instead of FTDNA's; testing and kin stay FTDNA's
    const geoUnits = D.units.map(/** @returns {WorldUnit} */ (u) => ({ ...u, detail: u.g?.detail, freq:u.g?.freq, n: u.g ? u.g.n : [0, 0], l: u.g ? u.g.l : {} })), geoBy = new Map(geoUnits.map((u) => [u.s, u]));
    const FTDNA_ONLY = new Set(["ratio", "tested", "kin"]);
    const useGeo = () => form.elements.src.value === "geo" && !FTDNA_ONLY.has(form.elements.m.value);
    const LIST = () => (useGeo() ? geoUnits : D.units), BY = () => (useGeo() ? geoBy : units);
    const svg = el("svg", { viewBox: "0 0 " + geo.w + " " + geo.h, role: "img", "aria-label": fig.getAttribute("aria-label") });
    const defs = el("defs", {}), pat = el("pattern", { id: "wm-hatch", width: "5", height: "5", patternUnits: "userSpaceOnUse" });
    pat.appendChild(el("rect", { width: "5", height: "5", class: "cmap-hatch-bg" }));
    pat.appendChild(el("line", { x1: "0", y1: "0", x2: "0", y2: "5", class: "cmap-hatch-ln" }));
    defs.appendChild(pat);
    svg.appendChild(defs);
    const g = el("g", {}), paths = new Map();
    for (const u of [...geo.units].sort((a, b) => Number(isSub(a.id)) - Number(isSub(b.id)))) { const p = el("path", { d: u.d, class: "u", "data-id": u.id }); paths.set(u.id, p); g.appendChild(p); }
    svg.appendChild(g);
    svg.appendChild(el("path", { d: geo.borders, class: "brd" }));
    const labels = el("g", { class: "wm-labels", "aria-hidden": "true", "pointer-events": "none" });
    const places = el("g", {class: "wm-country-names", "aria-hidden":"true","pointer-events":"none"});
    svg.append(labels,places);
    const nameSwitch = /** @type {HTMLInputElement} */ (document.getElementById("wm-names"));
    const clearSelection = /** @type {HTMLButtonElement} */ (document.getElementById("wm-clear"));
    const savePng = /** @type {HTMLButtonElement} */ (document.getElementById("wm-export"));
    const pngError = /** @type {HTMLElement} */ (document.getElementById("wm-png-error"));
    frame.appendChild(svg);
    let currentView = "world", selected = "";

    const F = form.elements;
    const drill = /** @type {HTMLAnchorElement|null} */ (document.querySelector("[data-atlas-tree]"));
    /** @param {string} [key] */
    function atlasLink(key) {
      const area = ({ "middle-east": "middle", "north-america": "north", "south-america": "south", "central-asia": "central", "east-asia": "eastAsia", "south-asia": "southAsia" })[currentView] || currentView;
      const params = new URLSearchParams({ v:"tree", dna:F.d.value, src:useGeo()?"geo":"tree", area, min:key?"20":F.n.value });
      params.set("place", selected || "none");
      if (!nameSwitch.checked) params.set("names","0");
      const leader=selected && F.m.value==="top" ? cur.get(selected)?.label : "";
      const branchKey = key || (leader && !leader.includes("/") ? leader : F.d.value === "mt" ? "H" : "R-M343");
      params.set("branch",branchKey);
      if(!key)params.set("min","20");
      return "/" + S.lang + "/map/#" + params;
    }
    /** @param {string} d @param {number} i */
    const letterOf = (d, i) => D.letters[d][i];
    /** @param {WorldUnit} u @param {string} d @param {number} L */
    const countOf = (u, d, L) => (u.l[d] || []).reduce((a, [i, v]) => a + (i === L ? v : 0), 0);
    /** @type {Record<string,WorldIndex>} */
    const index = {};
    /** @type {Map<string,Promise<ComparedBranch>>} */
    const files = new Map();
    // branch: the loaded one for this line; state: "" | "wait" | "none" | "err"; seq drops stale answers
    /** @type {{name:string, k:WorldSourceCounts}|null} */
    let branch = null;
    let state = "", seq = 0;
    /** @param {string} url */
    const getJson = (url) => fetch(url).then((r) => { if (!r.ok) throw new Error(url + " " + r.status); return r.json(); });
    /** @template T @param {Map<string,Promise<T>>} map @param {string} key @param {string} url @returns {Promise<T>} */
    function cached(map, key, url) {
      const current = map.get(key);
      if (current) return current;
      const request = getJson(url).catch(e => { map.delete(key); throw e; });
      map.set(key, request);
      return request;
    }
    /** @type {Map<string, Promise<WorldIndex["rows"]>>} */
    const indexes = new Map();
    /** @param {string} d */
    function loadIndex(d) {
      return cached(indexes, d, "/data/wm/" + d + "-index.json").then((rows) => {
        if (!index[d]) {
          const byName = new Map();
          // "R-M269", "M269" and the label all find the branch
          for (const [name, slug, label] of rows) for (const key of [name, name.replace(/^[A-Z][A-Za-z0-9]*-/, ""), label]) if (key && !byName.has(key.toLowerCase())) byName.set(key.toLowerCase(), { name, slug });
          index[d] = { rows, byName };
        }
        const dl = document.getElementById("wm-branches");
        if (dl && dl.dataset.d !== d && d === F.d.value) { dl.replaceChildren(...rows.map(([name, , label]) => new Option(label && label !== name ? label : "", name))); dl.dataset.d = d; }
        return index[d];
      });
    }
    const wantsBranch = () => F.lv.value === "branch" && (F.m.value === "share" || F.m.value === "diff");
    // The branch can change while the previous PNG is being encoded.
    function syncExport() {
      savePng.disabled = savePng.hasAttribute("aria-busy") || (wantsBranch() && !branch);
    }
    function refreshBranch(push = false) {
      const my = ++seq, d = F.d.value, want = F.b.value.trim().toLowerCase();
      branch = null;
      state = wantsBranch() && want ? "wait" : "";
      paint(push);
      if (!wantsBranch()) return;
      /** @param {string} next @param {WorldSourceCounts|null} [k] */
      const settle = (next, k) => { if (my !== seq) return; branch = k ? { name: next, k } : null; state = k ? "" : next; paint(); };
      loadIndex(d).then(async (ix) => {
        if (my !== seq || !want) return null;
        const hit = ix.byName.get(want);
        if (!hit) return /** @type {const} */ (["none", null]);
        const url = "/data/" + (d === "y" ? "clade" : "mt-clade") + "/" + hit.slug + ".json?v=2";
        const data = await cached(files, d + "/" + hit.slug, url);
        const f = Object.assign(Object.fromEntries(data.cc.map(([slug,n]) => [slug,n])), data.moreCountries);
        return /** @type {const} */ ([hit.name, { f, g: data.geo || {} }]);
      }).then((r) => { if (r) settle(r[0], r[1]); }, () => settle("err", null));
    }
    function fillSelects() {
      const d = F.d.value, n = +F.n.value;
      const keepL = F.l.value ? F.l.selectedOptions[0].textContent : null, keepC = F.c.value;
      const tot = new Map();
      for (const u of LIST()) if (!u.p) for (const [i, v] of u.l[d] || []) tot.set(i, (tot.get(i) || 0) + v);
      F.l.replaceChildren(...[...tot].sort((a, b) => b[1] - a[1]).map(([i]) => new Option(letterOf(d, i), String(i))));
      // the letter is kept by name: the indexes of the two lines differ
      const same = [...F.l.options].find((o) => o.textContent === keepL);
      if (same) F.l.value = same.value;
      const big = LIST().filter((u) => u.n[d === "y" ? 0 : 1] >= n).sort((a, b) => (S.names[a.s] || a.s).localeCompare(S.names[b.s] || b.s));
      F.c.replaceChildren(...big.map((u) => new Option(S.names[u.s] || u.s, u.s)));
      if ([...F.c.options].some((o) => o.value === keepC)) F.c.value = keepC;
      else if ([...F.c.options].some((o) => o.value === "russian-federation")) F.c.value = "russian-federation";
    }

    function compute() {
      const m = F.m.value, d = F.d.value, n = +F.n.value, di = d === "y" ? 0 : 1, out = new Map();
      const L = F.l.value === "" ? -1 : +F.l.value, byBranch = F.lv.value === "branch";
      /** @param {WorldUnit} u */
      const kOf = (u) => (byBranch ? (branch && (branch.k[useGeo() ? "g" : "f"] || {})[u.s]) || 0 : countOf(u, d, L));
      const legend = { kind: "seq", items: /** @type {string[][]} */ ([]), ends: /** @type {string[]} */ ([]) };
      if (byBranch && !branch && (m === "share" || m === "diff")) return { out, legend, missing: state || "pick" };
      /** @param {WorldUnit} u */
      const ok = (u) => u.n[di] >= n;
      // Project totals already include regions. FTDNA records them separately.
      /** @param {WorldUnit} u */
      const top = (u) => !u.p;
      /** @param {WorldUnit} u */
      const pooled = (u) => !useGeo() || top(u);
      /** @param {number[]|null} edges @param {(v:number)=>string} show */
      const seqLegend = (edges, show) => (edges ? SEQ.map((c, i) => [c, (i ? show(edges[i - 1]) : "") + (i < 4 ? "–" + show(edges[i]) : "+")]) : []);
      if (m === "top") {
        const seen = new Map();
        for (const u of LIST()) {
          const c = u.l[d] || [];
          if (!ok(u) || !c.length) continue;
          if (!paths.has(u.s)) continue;
          const v = c[0][1], leaders = c.filter(([, count]) => count === v);
          const group = leaders.map(([i]) => letterOf(d, i)).join("/");
          const detail = d === "y" && leaders.length === 1 && u.detail;
          const label = detail ? detail[0] : group;
          const base = leaders.length === 1 ? CAT(c[0][0]) : "var(--s0)";
          const fill = detail ? "var(--s-" + label + "," + base + ")" : base;
          const text = group + " — " + pf(v / u.n[di], 1) + (detail ? " (" + label + " — " + pf(detail[1] / u.n[di], 1) + ")" : "");
          out.set(u.s, { fill, text, label });
          const key = leaders.length === 1 ? label : S.s.wmTie;
          seen.set(key, { fill, count: (seen.get(key)?.count || 0) + 1 });
        }
        legend.kind = "cat";
        legend.items = [...seen].sort((a, b) => b[1].count - a[1].count).map(([group, item]) => [item.fill, group + " · " + nf(item.count)]);
      } else if (m === "share") {
        /** @type {[WorldUnit,number][] } */
        const vals = [];
        for (const u of LIST()) if (ok(u)) vals.push([u, Math.min(1, kOf(u) / u.n[di])]);
        const max = Math.max(1e-9, ...vals.map((x) => x[1])), edges = [1, 2, 3, 4].map((i) => max * (i / 5) ** 2);
        for (const [u, v] of vals) out.set(u.s, { fill: SEQ[binOf(v, edges)], text: pf(v, 1) });
        legend.items = SEQ.map((c, i) => [c, (i ? pf(edges[i - 1], 1) : "0") + "–" + (i < 4 ? pf(edges[i], 1) : pf(max, 1))]);
      } else if (m === "diff") {
        const ref = new Map(), byMacro = F.ref.value === "macro";
        for (const u of LIST()) {
          if (!pooled(u) || !ok(u)) continue;
          const key = byMacro ? u.r : "w", r = ref.get(key) || ref.set(key, { k: 0, n: 0 }).get(key);
          r.k += kOf(u);
          r.n += u.n[di];
        }
        for (const u of LIST()) {
          const r = ok(u) && ref.get(byMacro ? u.r : "w");
          if (!r || !r.n) continue;
          const x = C.diff(kOf(u), u.n[di], r.k / r.n);
          out.set(u.s, { fill: div(x.v, binOf(Math.abs(x.v), [0.05, 0.15, 0.3, 0.5])), text: pf(x.p, 1) + " / " + pf(r.k / r.n, 1) });
        }
        legend.kind = "div";
        legend.ends = [S.s.wmBelow, S.s.wmAbove];
      } else if (m === "ratio") {
        let ty = 0, tm = 0;
        for (const u of LIST()) { ty += u.n[0]; tm += u.n[1]; }
        for (const u of LIST()) {
          if (u.n[0] < n || u.n[1] < n) continue;
          const v = Math.log2((u.n[1] / u.n[0]) / (tm / ty));
          out.set(u.s, { fill: div(v, binOf(Math.abs(v), [0.25, 0.5, 1, 1.5])), text: "mt/Y " + df(u.n[1] / u.n[0]) });
        }
        legend.kind = "div";
        legend.ends = [S.s.wmLessMt, S.s.wmMoreMt];
      } else if (m === "similar") {
        const base = BY().get(F.c.value);
        if (base && ok(base) && base.freq?.[d]) {
          const index = window.CompareCore;
          const b = C.shares(base.freq[d]);
          for(const u of LIST()) if(ok(u) && u.freq?.[d]) {
            const v = u.s === base.s ? 1 : 1 - index.divergence(C.shares(u.freq[d]), b);
            out.set(u.s,{fill:u.s === base.s ? "var(--ink)" : SEQ[binOf(v,[0.2,0.4,0.6,0.8])],text:index.points(S.lang,v)});
          }
          legend.items = SEQ.map((c,i)=>[c,20*i+"–"+20*(i+1)]).concat([["var(--ink)",S.names[base.s]||base.s]]);
        }
      } else if (m === "diversity") {
        /** @type {[WorldUnit,number][] } */
        const vals = [];
        for (const u of LIST()) { if (!ok(u)) continue; const v = C.diversity(u.l[d] || []); if (v != null) vals.push([u, v]); }
        const edges = C.quantEdges(vals.filter(([u]) => top(u)).map((x) => x[1]));
        if (edges) for (const [u, v] of vals) out.set(u.s, { fill: SEQ[binOf(v, edges)], text: df(v) });
        legend.items = seqLegend(edges, (x) => df(x));
      } else if (m === "clusters") {
        const list = LIST().filter((u) => top(u) && ok(u) && (u.l[d] || []).length).sort((a, b) => b.n[di] - a.n[di]);
        const vec = list.map((u) => C.shares(u.l[d]));
        const dist = vec.map((a, i) => vec.map((b, j) => (i === j ? 0 : C.jsd(a, b))));
        const { medoids, assign } = C.kMedoids(dist, +F.k.value);
        const tops = medoids.map((mi) => [...vec[mi]].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([i]) => letterOf(d, i)).join(", "));
        list.forEach((u, i) => out.set(u.s, { fill: CAT(assign[i]), text: fmt(S.s.wmCluster, { i: assign[i] + 1, top: tops[assign[i]] }) }));
        legend.kind = "cat";
        legend.items = tops.map((tp, j) => [CAT(j), (j + 1) + ": " + tp]);
      } else if (m === "tested" || m === "kin") {
        /** @type {[WorldUnit,number][] } */
        const vals = [];
        for (const u of LIST()) { const v = m === "tested" ? u.t && u.t[di] : u.k; if (v != null) vals.push([u, v]); }
        const edges = C.quantEdges(vals.map((x) => x[1])), show = (/** @type {number} */ x) => (m === "tested" ? df(x, 1) : pf(x, 1));
        if (edges) for (const [u, v] of vals) out.set(u.s, { fill: SEQ[binOf(v, edges)], text: show(v) });
        legend.items = seqLegend(edges, show);
      }
      return { out, legend };
    }

    /** @param {string|null} c @param {string} text @param {string} [cls] */
    const sw = (c, text, cls) => { const s = document.createElement("span"), i = document.createElement("i"); i.className = "cmap-sw" + (cls ? " " + cls : ""); if (c) i.style.background = c; s.append(i, text); return s; };
    let cur = new Map();
    // Text is measured in SVG units so the same layout works in a file and on the screen.
    function drawLabels() {
      labels.replaceChildren();
      places.replaceChildren();
      if (world?.hidden || !svg.clientWidth || typeof window.placeMapLabels !== "function") return;
      const top = F.m.value === "top" && !fig?.classList.contains("map-no-codes"), showNames = nameSwitch.checked;
      if (!top && !showNames) return;
      const box = svg.viewBox.baseVal, pixel = Math.max(box.width / svg.clientWidth, box.height / svg.clientHeight);
      const size = (svg.clientWidth < 600 ? 11 : 13) * pixel;
      const nameSize = (svg.clientWidth < 600 ? 10.5 : 12) * pixel;
      labels.setAttribute("font-size", String(size));
      labels.setAttribute("stroke-width", String(size * 0.24));
      places.setAttribute("font-size", String(nameSize));
      places.setAttribute("stroke-width", String(nameSize * 0.26));
      /** @type {Map<string, SVGTextElement>} */
      const probes = new Map();
      /** @param {string} text @param {boolean} isName */
      function sample(text, isName) {
        const key = (isName ? "n" : "c") + text;
        if (!text || probes.has(key)) return;
        const node = el("text", { x: 0, y: 0 });
        node.textContent = text;
        probes.set(key, node);
        (isName ? places : labels).appendChild(node);
      }
      /** @type {MapTextTarget[]} */
      const targets = [];
      for (const [id, path] of paths) {
        const point = units.get(id)?.at;
        if (!point || (!cur.has(id) && isSub(id))) continue;
        const [x, y] = point;
        if (x < box.x - 2*size || x > box.x + box.width + 2*size || y < box.y - 2*size || y > box.y + box.height + 2*size) continue;
        const { width, height } = path.getBBox();
        const code = top ? cur.get(id)?.label || "" : "";
        const name = showNames ? S.names[id] || "" : "";
        if (!code && !name) continue;
        const children = LIST().filter(u => (u.p === id || geo.parents?.[u.s] === id) && cur.has(u.s));
        targets.push({
          id, x, y, width, height, code, name, selected: id === selected,
          contains(px, py) {
            const at = new DOMPoint(px, py);
            return path.isPointInFill(at) && !children.some(u => paths.get(u.s)?.isPointInFill(at));
          }
        });
      }
      for (const t of targets) { sample(t.code, false); sample(t.name, true); }
      const result = window.placeMapLabels(targets, [box.x,box.y,box.x+box.width,box.y+box.height], size, (text,isName) => {
        const node = probes.get((isName ? "n" : "c") + text);
        if (!node) throw Error("Missing map label");
        const bounds = node.getBBox();
        return [bounds.width,bounds.height];
      });
      labels.replaceChildren();
      places.replaceChildren();
      for (const { id, x, y, text, isName } of result) {
        const node = el("text", { x, y, "data-id": id });
        node.textContent = text;
        (isName ? places : labels).appendChild(node);
      }
    }

    new ResizeObserver(drawLabels).observe(svg);
    document.fonts.ready.then(drawLabels);

    function paint(push = false) {
      if (world?.hidden) return;
      const m = F.m.value, d = F.d.value, di = d === "y" ? 0 : 1, n = +F.n.value;
      const pickable = m === "share" || m === "diff";
      for (const [k, on] of [["lv", pickable], ["l", pickable && F.lv.value === "letter"], ["b", pickable && F.lv.value === "branch"], ["ref", m === "diff"], ["c", m === "similar"], ["k", m === "clusters"], ["d", m !== "ratio" && m !== "kin"], ["src", !FTDNA_ONLY.has(m)], ["n", m !== "tested" && m !== "kin"]]) /** @type {HTMLElement} */ (form.querySelector(".wm-" + k)).hidden = !on;
      const { out, legend, missing } = compute();
      syncExport();
      cur = out;
      /** @param {WorldUnit} u */
      const nOf = (u) => (m === "ratio" ? Math.min(u.n[0], u.n[1]) : u.n[di]);
      for (const [id, p] of paths) {
        const u = BY().get(id), v = out.get(id);
        // a region without its own value lets its country's colour through; hatching means too few samples, nothing else
        let fill = "var(--grid)";
        if (v) fill = v.fill;
        else if (u && u.p) fill = "transparent";
        else if (u && m !== "tested" && m !== "kin" && nOf(u) > 0 && nOf(u) < n) fill = "url(#wm-hatch)";
        p.style.fill = fill;
        p.classList.toggle("wm-clear", fill === "transparent");
        p.classList.toggle("wm-pick", id === selected);
      }
      legendEl.replaceChildren();
      if (legend.kind === "div") {
        const wrap = document.createElement("span"), b1 = document.createElement("b"), b2 = document.createElement("b");
        wrap.className = "wm-div";
        b1.textContent = legend.ends[0];
        b2.textContent = legend.ends[1];
        const steps = [4, 3, 2, 1, 0].map((s) => div(-1, s)).concat([0, 1, 2, 3, 4].map((s) => div(1, s)));
        wrap.append(b1, ...steps.map((c) => { const i = document.createElement("i"); i.className = "cmap-sw"; i.style.background = c; return i; }), b2);
        legendEl.append(wrap);
      } else for (const [c, t] of legend.items) {
        const item = sw(c, t), key = t.split(" · ")[0];
        if (drill && m === "top" && key !== S.s.wmTie) {
          const a = document.createElement("a");
          a.dataset.branch = key; a.href = atlasLink(key);
          a.append(item); legendEl.append(a);
        } else legendEl.append(item);
      }
      if (m !== "tested" && m !== "kin") legendEl.append(sw("var(--grid)", S.s.wmLegendNone), sw(null, fmt(useGeo() ? S.s.wmLegendSmallGeo : S.s.wmLegendSmall, { n: nf(n) }), "msm"));
      drawLabels();
      camera.sync();
      const shown = [...out.keys()].filter(id => paths.has(id)).length;
      qEl.textContent = S.modes[m] + " " + (missing ? { wait: S.s.wmBranchWait, none: S.s.wmBranchNone, err: S.s.wmBranchErr, pick: S.s.wmBranchPick }[missing] : fmt(S.s.wmShown, { n: nf(shown) }));
      say(selected);
      save(push);
    }
    /** @param {boolean} push */
    function save(push) {
      if (world?.hidden) return;
      const st = new URLSearchParams();
      for (const k of ["m", "d", "src", "lv", "l", "b", "ref", "c", "k", "n"]) {
        if (/** @type {HTMLElement} */ (form.querySelector(".wm-" + k)).hidden || F[k].value === "") continue;
        st.set(k, k === "l" ? F.l.selectedOptions[0].textContent : k === "b" ? (branch ? branch.name : F.b.value.trim()) : F[k].value);
      }
      if (currentView !== "world") st.set("v", currentView);
      if (selected) st.set("id", selected);
      if (!nameSwitch.checked) st.set("names","0");
      camera.write(st);
      clearSelection.disabled = !selected;
      if (drill) {
        drill.href = atlasLink();
        for (const a of legendEl.querySelectorAll("a[data-branch]")) if (a instanceof HTMLAnchorElement) a.href = atlasLink(a.dataset.branch);
      }
      const hash = "#" + st.toString();
      if (hash !== location.hash) history[push ? "pushState" : "replaceState"](null, "", hash);
    }

    /** @param {string|null} id */
    function say(id) {
      if (!id) { cap.textContent = ""; return; }
      const u = BY().get(id), v = cur.get(id);
      if (!u) { cap.textContent = ""; return; }
      const m = F.m.value, di = F.d.value === "y" ? 0 : 1;
      cap.textContent = (S.names[id] || id) + ": " + (v ? fmt(S.s["wmCap_" + m], { v: v.text, nn: fmt(useGeo() ? S.s.wmNPeople : S.s.wmNKits, { n: nf(u.n[di]) }), y: nf(u.n[0]), mt: nf(u.n[1]) }) : S.s.wmNoData);
    }
    /** @param {MouseEvent} ev */
    const unitAt = (ev) => { const t = ev.target instanceof Element && ev.target.closest(".u"); return t ? t.getAttribute("data-id") : null; };
    svg.addEventListener("mouseover", (ev) => { const id = unitAt(ev); if (id) say(id); });
    svg.addEventListener("mouseleave", () => say(selected));
    svg.addEventListener("click", (ev) => {
      const id = unitAt(ev);
      paths.get(selected)?.classList.remove("wm-pick");
      selected = id && units.has(id) && selected !== id ? id : "";
      paths.get(selected)?.classList.add("wm-pick");
      drawLabels();
      say(selected);
      save(true);
    });

    nameSwitch.addEventListener("change", () => { camera.draw(); save(true); });
    clearSelection.addEventListener("click", () => {
      selected = "";
      paint(true);
    });
    /** @param {URLSearchParams} params */
    function exportText(params) {
      const ru = S.lang === "ru";
      const m = F.m.value;
      const title = m === "similar" ? (ru ? "Сходство с выборкой" : "Similarity to")
        : m === "diff" ? (ru ? "Отклонение от средней доли" : "Difference from the mean share")
        : F.m.selectedOptions[0].text;
      const group = params.get("b") || params.get("l");
      const reference = params.has("c") ? S.names[F.c.value] : "";
      const dna = params.has("d") ? (F.d.value === "mt" ? (ru ? "мтДНК" : "mtDNA") : (ru ? "Y-ДНК" : "Y-DNA")) : "";
      const parts = [dna, viewBtns.find((b) => b.dataset.v === currentView)?.textContent,
        params.has("src") ? F.src.selectedOptions[0].text : "FTDNA",
        params.has("ref") ? F.ref.selectedOptions[0].text : "",
        params.has("k") ? "k = " + F.k.value : "", params.has("n") ? "n ≥ " + F.n.value : ""];
      return {
        title: reference ? title + (ru ? " «" + reference + "»" : " " + reference) : [title, group].filter(Boolean).join(" · "),
        meta: parts.filter(Boolean).join(" · "),
      };
    }
    savePng.addEventListener("click", async () => {
      if (savePng.disabled) return;
      savePng.disabled = true;
      savePng.setAttribute("aria-busy","true");
      pngError.hidden = true;
      try {
        const params = new URLSearchParams(location.hash.slice(1));
        const night = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const stamp = window.mapPngStamp(S.lang, new Date());
        const name = window.mapPngName("world", params, stamp.day, S.lang, night);
        const text = exportText(params);
        const width = 2560, height = Math.round(width * svg.clientHeight / svg.clientWidth);
        const unit = Math.max(svg.viewBox.baseVal.width / svg.clientWidth, svg.viewBox.baseVal.height / svg.clientHeight);
        const copy = /** @type {SVGSVGElement} */ (svg.cloneNode(true));
        copy.setAttribute("width", String(width));
        copy.setAttribute("height", String(height));
        copy.style.backgroundColor = getComputedStyle(frame).backgroundColor;
        // An SVG loaded into an Image cannot see the page stylesheet or the current colour scheme.
        const nodes = copy.querySelectorAll("*");
        svg.querySelectorAll("*").forEach((item, index) => {
          const clone = nodes[index], style = getComputedStyle(item);
          clone.removeAttribute("style");
          for (const key of ["fill", "fill-rule", "stroke", "stroke-linecap", "stroke-linejoin", "paint-order", "opacity", "display"]) {
            const value = style.getPropertyValue(key);
            if (value) clone.setAttribute(key, value.includes("#wm-hatch") ? "url(#wm-hatch)" : value);
          }
          if (style.stroke !== "none") {
            const factor = style.vectorEffect === "non-scaling-stroke" ? unit : 1;
            clone.setAttribute("stroke-width", String(parseFloat(style.strokeWidth) * factor));
          }
          if (item.localName === "text") {
            for (const key of ["font-family","font-size","font-weight","text-anchor","dominant-baseline"])
              clone.setAttribute(key, style.getPropertyValue(key));
          }
        });
        // Freeze both the name and the picture before the first await.
        const drawing = new XMLSerializer().serializeToString(copy);
        const bands = window.mapPngFrame(width, svg.clientWidth < 640, night, stamp, text.title, text.meta);
        const { svgPng } = await import("./image-export.js?map=2");
        const blob = await svgPng(drawing, width, height, bands);
        const a = document.createElement("a");
        a.download = name;
        a.href = URL.createObjectURL(blob);
        document.body.append(a);
        a.click();
        a.remove();
        window.setTimeout(() => URL.revokeObjectURL(a.href),30000);
      } catch {
        pngError.hidden = false;
      } finally {
        savePng.removeAttribute("aria-busy");
        syncExport();
      }
    });


    const camera = window.mountSvgMap({
      root: fig, frame, svg, key: "world", world: [0, 0, geo.w, geo.h], standalone: true,
      overlays: [{ key: "codes", title: window.mapText("Гаплогруппы", "Haplogroups"), available: () => F.m.value === "top" }],
      apply: (b) => {
        if (svg.clientWidth && svg.clientHeight) pat.setAttribute("patternTransform", "rotate(45) scale(" + Math.max(b[2] / svg.clientWidth, b[3] / svg.clientHeight) + ")");
        drawLabels();
      },
      save,
    });
    const nameLabel = nameSwitch.closest("label");
    nameSwitch.dataset.mapLayer = "labels";
    if (nameLabel) fig.querySelector(".map-layers")?.append(nameLabel);
    const narrow = window.matchMedia("(max-width: 600px)");
    narrow.addEventListener("change", () => { view(currentView); drawLabels(); });
    const viewBtns = [.../** @type {NodeListOf<HTMLElement>} */ (fig.querySelectorAll(".wm-views .tab"))];
    /** @param {string} v */
    function view(v, reset = false) {
      currentView = v;
      const b = v !== "world" && geo.views[v];
      let box = [0, 0, geo.w, geo.h];
      // On phones fit the region more tightly without stretching the projection.
      const ratio = b && narrow.matches ? Math.max(1.05, Math.min(2, b[2] / b[3])) : 2;
      frame.style.aspectRatio = String(ratio);
      if (b) {
        const [x, y, w, h] = b, width = Math.max(w, h * ratio) * 1.08, height = width / ratio;
        box = [x + (w - width) / 2, y + (h - height) / 2, width, height];
      }
      camera.setView(box, reset);
      viewBtns.forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.v === v)));
      const active=viewBtns.find(b=>b.dataset.v===v), strip=active?.parentElement;
      if(active&&strip&&strip.scrollWidth>strip.clientWidth){
        const edge=active.getBoundingClientRect().left-strip.getBoundingClientRect().left;
        strip.scrollLeft+=edge-(strip.clientWidth-active.offsetWidth)/2;
      }
    }
    viewBtns.forEach((b) => { if (b.dataset.v !== "world" && !geo.views[b.dataset.v || ""]) b.remove(); else b.addEventListener("click", () => { view(b.dataset.v || "world", true); save(true); }); });

    // the hash first, so a shared link opens on its own map
    function fromHash() {
      if (world?.hidden) return;
      const h = new URLSearchParams(location.hash.slice(1));
      form.reset();
      nameSwitch.checked = h.get("names") !== "0";
      F.l.replaceChildren();
      F.c.replaceChildren();
      const v = h.get("v"), id = h.get("id");
      view(v && viewBtns.some(b => b.isConnected && b.dataset.v === v) ? v : "world");
      selected = id && units.has(id) && paths.has(id) ? id : "";
      for (const k of ["m", "d", "src", "lv", "ref", "k", "n"]) if (h.get(k) && [...F[k].options].some((o) => o.value === h.get(k))) F[k].value = h.get(k) || "";
      F.b.value = h.get("b") || "";
      camera.restore(h);
      fillSelects();
      const l = [...F.l.options].find((o) => o.textContent === h.get("l"));
      if (l) F.l.value = l.value;
      if (h.get("c") && [...F.c.options].some((o) => o.value === h.get("c"))) F.c.value = h.get("c") || "";
      refreshBranch();
    }
    form.addEventListener("change", (ev) => {
      if (ev.target === F.d || ev.target === F.n || ev.target === F.src || ev.target === F.m) fillSelects();
      if (ev.target === F.d || ev.target === F.b || ev.target === F.lv || ev.target === F.m) refreshBranch(true); else paint(true);
    });
    F.b.addEventListener("focus", () => { loadIndex(F.d.value).catch(() => {}); });
    window.addEventListener("hashchange", fromHash);
    window.addEventListener("pageshow", (e) => { if (e.persisted) fromHash(); });
    fromHash();
  }).catch((e) => {
    fig.hidden = true;
    form.hidden = true;
    if (qEl) qEl.hidden = true;
    const failure = document.getElementById("map-load-error");
    if (failure && !world?.hidden) failure.hidden = false;
    console.error("world map:", e);
  });
})();
