// @ts-check
(function () {
  "use strict";
  const figs = [.../** @type {NodeListOf<HTMLElement>} */ (document.querySelectorAll(".simmap"))];
  if (!figs.length) return;
  const NS = "http://www.w3.org/2000/svg";
  /** @template {keyof SVGElementTagNameMap} K @param {K} tag @param {SvgAttrs} attrs */
  const el = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, String(attrs[k])); return e; };
  /** @param {string} s @param {Record<string,unknown>} v */
  const fmt = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => (k in v ? String(v[k]) : m));
  /** @param {object} o @param {string} k */
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

  const geoP = /** @type {Promise<MapGeometry>} */ (window.ftdJson("/assets/map-world.json"));
  window.ftdSimilarityReady = Promise.all([geoP, /** @type {Promise<MapBase>} */ (window.ftdJson("/data/map-base.json?v=3"))])
    .then(([geo, base]) => figs.forEach((fig) => draw(fig, geo, base)))
    .catch((e) => { figs.forEach((f) => { f.hidden = true; }); console.error("similar map:", e); });

  /** @param {HTMLElement} fig @param {MapGeometry} geo @param {MapBase} base */
  function draw(fig, geo, base) {
    /** @type {{lang:string, kind:Dna, edges:number[], self:string, parent?:string, sim:Record<string,number>, top:string[], s:Record<string,string>}} */
    const D = JSON.parse(fig.querySelector('script[type="application/json"]')?.textContent || "");
    const frame = /** @type {HTMLElement} */ (fig.querySelector(".cmap-frame")), cap = /** @type {HTMLElement} */ (fig.querySelector(".cmap-cap")), sub = base.sub || {};
    /** @param {string} id */
    const name = (id) => (base.names[id] ? base.names[id][D.lang === "ru" ? 0 : 1] : id);
    /** @param {number} v */
    const bin = (v) => { const i = D.edges.findIndex((x) => v <= x); return i < 0 ? D.edges.length + 1 : i + 1; };
    /** @param {string} id */
    const own = (id) => id === D.self || sub[id] === D.self;
    // a region with no value of its own lets its country's colour through; a region page's own country stays plain under it
    /** @param {string} id */
    const cls = (id) => (own(id) ? "msf" : has(D.sim, id) ? "m" + bin(D.sim[id]) : id === D.parent ? "mna" : has(sub, id) ? "mnone" : base.names[id] ? "msm" : "mna");
    const svg = el("svg", { viewBox: "0 0 " + geo.w + " " + geo.h, role: "img", "aria-label": fig.dataset.label });
    // one pattern per map: Chrome draws no pattern that sits in a hidden panel
    const hatch = fig.id + "-hatch", defs = el("defs", {}), pat = el("pattern", { id: hatch, width: "5", height: "5", patternUnits: "userSpaceOnUse" });
    pat.appendChild(el("rect", { width: "5", height: "5", class: "cmap-hatch-bg" }));
    pat.appendChild(el("line", { x1: "0", y1: "0", x2: "0", y2: "5", class: "cmap-hatch-ln" }));
    defs.appendChild(pat);
    svg.appendChild(defs);
    const g = el("g", {}), paths = new Map();
    for (const u of [...geo.units].sort((a, b) => Number(has(sub, a.id)) - Number(has(sub, b.id)))) {
      const c = cls(u.id), p = el("path", { d: u.d, class: "u " + c, "data-id": u.id });
      if (c === "msm") p.style.setProperty("--f", "url(#" + hatch + ")");
      paths.set(u.id, p);
      g.appendChild(p);
    }
    svg.appendChild(g);
    svg.appendChild(el("path", { d: geo.borders, class: "brd" }));
    frame.appendChild(svg);

    /** @param {string|null} id */
    function say(id) {
      cap.replaceChildren();
      if (!id || own(id)) return;
      if (!has(D.sim, id)) { if (base.names[id] && id !== D.parent) cap.textContent = fmt(D.s.few, { name: name(id) }); return; }
      cap.append(fmt(D.s.cap, { name: name(id), pct: (D.sim[id]/10).toFixed(1).replace(".", D.lang === "ru" ? "," : ".") }) + " ");
      const a = document.createElement("a");
      a.href = "/" + D.lang + "/compare/#a=c:" + D.self + ",c:" + id + "&mds=" + D.kind;
      a.textContent = D.s.compare;
      cap.append(a);
    }
    /** @param {MouseEvent} ev */
    const unitAt = (ev) => { const t = ev.target instanceof Element && ev.target.closest(".u"); return t ? t.getAttribute("data-id") : null; };
    const list = fig.nextElementSibling;
    const details = list instanceof HTMLDetailsElement && list.classList.contains("simmap-all") ? list : null;
    const selectedKey = "pick-" + D.kind, viewKey = fig.id, listKey = "list-" + D.kind;
    /** @type {string|null} */
    let selected = null;
    const ring = el("path", { class: "ring", "aria-hidden": "true" });
    svg.appendChild(ring);
    const clear = document.createElement("button");
    clear.type = "button";
    clear.className = "tab";
    clear.textContent = D.s.clear;
    clear.addEventListener("click", () => { pick(null); remember(); });
    /** @param {string|null} id */
    function pick(id) {
      selected = id && !own(id) && paths.has(id) && !["mnone", "mna"].includes(cls(id)) ? id : null;
      say(selected);
      ring.setAttribute("d", selected ? paths.get(selected).getAttribute("d") : "");
      if (selected) cap.append(" ", clear);
    }
    svg.addEventListener("mouseover", ev => { if (!selected) say(unitAt(ev)); });
    fig.addEventListener("mouseleave", () => { if (!selected) say(null); });
    svg.addEventListener("click", ev => {
      const id = unitAt(ev);
      pick(id === selected ? null : id);
      remember();
    });

    /** @param {string[]} ids */
    const box = (ids) => {
      const bs = ids.map((id) => paths.get(id)).filter(Boolean).map((p) => p.getBBox());
      if (!bs.length) return null;
      const x0 = Math.min(...bs.map((b) => b.x)), x1 = Math.max(...bs.map((b) => b.x + b.width));
      const y0 = Math.min(...bs.map((b) => b.y)), y1 = Math.max(...bs.map((b) => b.y + b.height));
      const w = Math.max((x1 - x0) * 1.3, (y1 - y0) * 1.3 * 2, 120), h = w / 2;
      if (w > geo.w * 0.9) return null;
      /** @param {number} v @param {number} lo @param {number} hi */
      const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
      return [clamp((x0 + x1) / 2 - w / 2, 0, geo.w - w), clamp((y0 + y1) / 2 - h / 2, 0, Math.max(0, geo.h - h)), w, h];
    };
    const buttons = [.../** @type {NodeListOf<HTMLElement>} */ (fig.querySelectorAll(".simmap-views .tab"))];
    // a map in a hidden panel has no boxes yet: the near view is found once it shows
    /** @type {number[] | null | undefined} */
    let near;
    let cur = "near";
    const camera = window.mountSvgMap({
      key: fig.id, root: fig, frame, svg, world: [0, 0, geo.w, geo.h],
      labels: { paths, base, selected: () => selected },
      apply: (b) => {
        if (svg.clientWidth) pat.setAttribute("patternTransform", "rotate(45) scale(" + Math.max(b[2] / svg.clientWidth, b[3] / svg.clientHeight) + ")");
      },
    });
    /** @type {ResizeObserver | null} */
    let ro = null;
    /** @param {string} v */
    function view(v, reset = false) {
      cur = v;
      if (near === undefined && frame.clientWidth) {
        near = box([D.self, ...D.top]);
        /** @type {HTMLElement} */ (fig.querySelector(".simmap-views")).hidden = !near;
        if (ro) ro.disconnect();
      }
      const b = v === "near" && near ? near : [0, 0, geo.w, geo.h];
      if (frame.clientWidth) svg.dataset.summaryView = (box([D.self, ...D.top.slice(0, 3)]) || [0, 0, geo.w, geo.h]).join(" ");
      camera.setView(b, reset);
      if (near !== undefined) buttons.forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.v === (b === near ? "near" : "world"))));
    }
    function remember() {
      const url = new URL(location.href);
      if (selected) url.searchParams.set(selectedKey, selected);
      else url.searchParams.delete(selectedKey);
      if (cur === "world") url.searchParams.set(viewKey, cur);
      else url.searchParams.delete(viewKey);
      if (details?.open) url.searchParams.set(listKey, "1");
      else url.searchParams.delete(listKey);
      camera.write(url.searchParams);
      window.commitMapURL(url, true);
    }
    function restore() {
      const params = new URLSearchParams(location.search);
      view(params.get(viewKey) === "world" ? "world" : "near");
      pick(params.get(selectedKey));
      if (details) details.open = params.get(listKey) === "1";
    }
    buttons.forEach(x => x.addEventListener("click", () => {
      view(x.dataset.v || "world", true);
      remember();
    }));
    details?.addEventListener("toggle", remember);
    window.addEventListener("popstate", restore);
    window.addEventListener("pageshow", restore);
    restore();
    if (near === undefined && window.ResizeObserver) (ro = new ResizeObserver(() => { if (near === undefined) view(cur); })).observe(frame);
  }
})();
