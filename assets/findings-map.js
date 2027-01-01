// @ts-check
// The maps under findings sections: colours and captions come with the page, the shapes from map-world.json.
(function () {
  "use strict";
  const figs = [.../** @type {NodeListOf<HTMLElement>} */ (document.querySelectorAll(".fmap"))];
  if (!figs.length) return;
  const NS = "http://www.w3.org/2000/svg";
  /** @template {keyof SVGElementTagNameMap} K @param {K} tag @param {SvgAttrs} attrs */
  const el = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, String(attrs[k])); return e; };
  /** @param {object} o @param {string} k */
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

  const geoP = /** @type {Promise<MapGeometry>} */ (window.ftdJson("/assets/map-world.json"));
  Promise.all([geoP, /** @type {Promise<MapBase>} */ (window.ftdJson("/data/map-base.json?v=3"))])
    .then(([geo, base]) => figs.forEach((fig) => draw(fig, geo, base)))
    .catch((e) => { figs.forEach((f) => { f.hidden = true; }); console.error("findings map:", e); });

  /** @param {HTMLElement} fig @param {MapGeometry} geo @param {MapBase} base */
  function draw(fig, geo, base) {
    /** @type {{lang:string, v:Record<string,[string,string]>,none:string}} */
    const D = JSON.parse(fig.querySelector('script[type="application/json"]')?.textContent || "");
    const frame = /** @type {HTMLElement} */ (fig.querySelector(".cmap-frame")), cap = /** @type {HTMLElement} */ (fig.querySelector(".cmap-cap")), sub = base.sub || {};
    /** @param {string} id */
    const name = (id) => (base.names[id] ? base.names[id][D.lang === "ru" ? 0 : 1] : id);
    // a region with no value of its own lets its country's colour through
    /** @param {string} id */
    const cls = (id) => (has(D.v, id) ? D.v[id][0] : has(sub, id) ? "mnone" : "mna");
    const svg = el("svg", { viewBox: "0 0 " + geo.w + " " + geo.h, role: "img", "aria-label": fig.dataset.label });
    const g = el("g", {});
    for (const u of [...geo.units].sort((a, b) => Number(has(sub, a.id)) - Number(has(sub, b.id)))) g.appendChild(el("path", { d: u.d, class: "u " + cls(u.id), "data-id": u.id }));
    svg.appendChild(g);
    svg.appendChild(el("path", { d: geo.borders, class: "brd" }));
    frame.appendChild(svg);

    /** @param {string|null} id */
    function say(id) {
      if (!id) { cap.textContent = ""; return; }
      cap.textContent = name(id) + ": " + (has(D.v, id) ? D.v[id][1] : D.none);
    }
    /** @param {MouseEvent} ev */
    const unitAt = (ev) => { const t = ev.target instanceof Element && ev.target.closest(".u"); return t ? t.getAttribute("data-id") : null; };
    const paths = new Map([...g.querySelectorAll("path")].map((p) => [p.getAttribute("data-id") || "", p]));
    const outline = el("path", { class: "ring" });
    svg.appendChild(outline);
    const buttons = [.../** @type {NodeListOf<HTMLElement>} */ (fig.querySelectorAll(".fmap-views .tab"))];
    const viewKey = "view-" + fig.id, pickKey = "pick-" + fig.id;
    let active = "world", selected = "";
    const camera = window.mountSvgMap({
      key: fig.id, root: fig, frame, svg, world: [0, 0, geo.w, geo.h],
      labels: { paths, base, selected: () => selected },
      selected: () => !!selected, clear: () => { pick(""); save(); },
    });
    function save() {
      const url = new URL(location.href);
      if (active === "world") url.searchParams.delete(viewKey); else url.searchParams.set(viewKey, active);
      if (selected) url.searchParams.set(pickKey, selected); else url.searchParams.delete(pickKey);
      camera.write(url.searchParams);
      window.commitMapURL(url, true);
    }
    /** @param {string} id */
    function pick(id) {
      selected = paths.has(id) ? id : "";
      outline.setAttribute("d", paths.get(selected)?.getAttribute("d") || "");
      say(selected);
      camera.draw();
    }
    svg.addEventListener("mouseover", (ev) => { if (!selected) say(unitAt(ev)); });
    svg.addEventListener("pointerleave", () => { if (!selected) say(null); });
    svg.addEventListener("click", (ev) => {
      const id = unitAt(ev);
      pick(id && id !== selected ? id : ""); save();
    });
    /** @param {string} v */
    function view(v, reset = false) {
      active = v;
      const b = v !== "world" && geo.views[v];
      let box = [0, 0, geo.w, geo.h];
      if (b) { const [x, y, w, h] = b, W = Math.max(w, h * 2) * 1.08; box = [x + w / 2 - W / 2, y + h / 2 - W / 4, W, W / 2]; }
      camera.setView(box, reset);
      buttons.forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.v === v)));
    }
    buttons.forEach((x) => {
      if (x.dataset.v !== "world" && !geo.views[x.dataset.v || ""]) x.remove();
      else x.addEventListener("click", () => { view(x.dataset.v || "world", true); save(); });
    });
    function restore() {
      const q = new URLSearchParams(location.search), v = q.get(viewKey);
      view(v && buttons.some((x) => x.isConnected && x.dataset.v === v) ? v : "world");
      pick(q.get(pickKey) || "");
    }
    window.addEventListener("popstate", restore);
    window.addEventListener("pageshow", restore);
    restore();
  }
})();
