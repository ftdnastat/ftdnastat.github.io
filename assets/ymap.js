window.ftdYmapStrings={"ru":{"ymapPlay":"Запуск","ymapStop":"Стоп","ymapProgress":"Положение на пути","ymapKm":"{d} из {total} км","ymapBce":"{n} г. до н. э.","ymapCe":"{n} г. н. э.","ymapAgoYears":"~{n} лет назад","ymapAgoK":"~{n} тыс. лет назад","ymapError":"Карта не загрузилась.","ymapLoading":"Загрузка карты…","ymapEpochs":"Цвет пути — археологическая эпоха (границы условны):","ymapEpPaleo":"Палеолит","ymapEpMeso":"Мезолит","ymapEpNeo":"Неолит","ymapEpChalco":"Энеолит","ymapEpBronze":"Бронзовый век","ymapEpIron":"Железный век","ymapEpMedieval":"Средневековье","ymapEpModern":"Новое время","ymapInfoPage":"Страница ветки на сайте","ymapInfoDiscover":"Ветка в FTDNA Discover","ymapInfoHint":"Нажмите на метку, чтобы увидеть возраст ветки и ссылки.","ymapClose":"Закрыть","ymapTrunk":"Общий ствол","ymapFocus":"К территории","ymapNear":"К ветке","ymapFull":"Весь путь","ymapKids":"Дочерние ветки · число образцов с известной страной во всём дереве FTDNA","ymapKidGo":"Открыть путь ветви {name}","ymapKidsMulti":"Дочерние ветки · число образцов с известной страной во всём дереве FTDNA","ymapEstMark":"оценка ftdnastat","ymapEstLegend":"Точками — оценка ftdnastat","ymapLeadMt":"Путь материнской линии по модели FamilyTreeDNA Discover. Даты показывают, когда жил общий предок каждой ветви.","ymapLeadMtEst":"До ветви {from} показан путь по модели FamilyTreeDNA Discover. Дальше точками отмечена оценка ftdnastat. Для неё мы учитываем географию образцов и рельеф. Даты показывают, когда жил общий предок каждой ветви.","ymapForkNote":"Выберите дочернюю ветвь под картой, чтобы увидеть её путь.","ymapCommonNote":"Самые частые ветки с известным маршрутом. Размер выборки — {n}.","ymapSignatureNote":"Эти ветки встречаются как минимум втрое чаще, чем в мировой выборке FTDNA. Размер выборки — {n}.","ymapNoSignature":"Для характерных веток нет подходящих маршрутов.","ymapNoCommon":"Для частых веток нет подходящих маршрутов.","ymapOutline":"Территория: {name}","ymapShowKids":"Показать дочерние ветки","ymapHideKids":"Скрыть дочерние ветки"},"en":{"ymapPlay":"Start","ymapStop":"Stop","ymapProgress":"Position along the path","ymapKm":"{d} of {total} km","ymapBce":"{n} BCE","ymapCe":"{n} CE","ymapAgoYears":"~{n} years ago","ymapAgoK":"~{n}k years ago","ymapError":"The map failed to load.","ymapLoading":"Loading the map…","ymapEpochs":"Path colour — archaeological epoch (boundaries are conventional):","ymapEpPaleo":"Palaeolithic","ymapEpMeso":"Mesolithic","ymapEpNeo":"Neolithic","ymapEpChalco":"Chalcolithic","ymapEpBronze":"Bronze Age","ymapEpIron":"Iron Age","ymapEpMedieval":"Middle Ages","ymapEpModern":"Modern era","ymapInfoPage":"Branch page on this site","ymapInfoDiscover":"Branch in FTDNA Discover","ymapInfoHint":"Click a label to see the branch age and links.","ymapClose":"Close","ymapTrunk":"Shared trunk","ymapFocus":"Zoom to territory","ymapNear":"Zoom to the branch","ymapFull":"Whole path","ymapKids":"Child branches · FTDNA samples worldwide with a known country","ymapKidGo":"View the route for {name}","ymapKidsMulti":"Child branches · FTDNA samples worldwide with a known country","ymapEstMark":"ftdnastat's estimate","ymapEstLegend":"Dotted: ftdnastat's estimate","ymapLeadMt":"FamilyTreeDNA Discover models the route of this maternal line. Dates show when the common ancestor of each branch lived.","ymapLeadMtEst":"The route follows the FamilyTreeDNA Discover model up to {from}. The dotted line shows where ftdnastat estimates the lineage went next, based on sample locations and terrain. Dates show when the common ancestor of each branch lived.","ymapForkNote":"Choose a child branch below the map to see its route.","ymapCommonNote":"Most frequent branches with a known route. Sample size · {n}.","ymapSignatureNote":"Each branch has at least three times its worldwide share in FTDNA. Sample size · {n}.","ymapNoSignature":"No distinctive branches with a route qualify.","ymapNoCommon":"No common branches with a route qualify.","ymapOutline":"Territory: {name}","ymapShowKids":"Show child branches","ymapHideKids":"Hide child branches"}};
// @ts-check
(function () {
  "use strict";
  const container = document.querySelector("figure.ymap");
  const blobEl = document.getElementById("ymap-data");
  if (!container || !blobEl || !window.YmapCore) return;
  const fig = container;
  /** @type {MigrationConfig} */
  const D = JSON.parse(blobEl.textContent);
  // a country page carries a Y and an mt set of branches (D.kinds): the switch swaps them into D
  let MT = false, DATA = "";
  /** @param {string} k */
  const useKind = (k) => {
    if (D.kinds) Object.assign(D, D.kinds[k], { kind: k });
    MT = D.kind === "mt";
    DATA = MT ? "/data/mtmap" : "/data/ymap";
  };
  const defaultKind = D.kind || "y";
  useKind(defaultKind);
  const C = window.YmapCore;
  const S = D.s || window.ftdYmapStrings[D.lang];
  const frame = /** @type {HTMLElement} */ (fig.querySelector(".ymap-frame"));
  const STORY = "https://discover.familytreedna.com/y-dna/";
  /** @param {string} s @param {Record<string,string|number>} v */
  const fmt = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => (k in v ? String(v[k]) : m));
  /** @param {number} y */
  const year = (y) => C.formatYear(y, D.now, D.lang, { bce: S.ymapBce, ce: S.ymapCe, agoYears: S.ymapAgoYears, agoK: S.ymapAgoK });
  // --acc and the compare colours hold light-dark(): only an element resolves them to the theme's colour
  /** @param {string} v */
  const resolved = (v) => { const e = document.body.appendChild(document.createElement("i")); e.style.color = v; const c = getComputedStyle(e).color; e.remove(); return c; };
  const accent = () => resolved("var(--acc)") || "#1f66bd";
  /** @template {keyof HTMLElementTagNameMap} K @param {K} tag @param {string|null} [cls] @param {string} [text] */
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  /** @param {string} name */
  const cssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  // Google clips a polyline at the antimeridian even with noWrap longitudes; geodesic segments between the
  // closely spaced smoothed points take the short way across it instead
  /** @param {number} lat @param {number} lng */
  const LL = (lat, lng) => ({ lat, lng });
  /** @param {string} url */
  const getFile = (url) => /** @type {Promise<RouteFile>} */ (window.ftdJson(url));

  /** @param {string} dir */
  const getRoot = dir => /** @type {Promise<RouteRoot>} */ (window.ftdJson(dir + "-root.json"));

  // The map engine is the only part that knows about Google; everything else works on the joined path.
  /** @type {Promise<void>|null|undefined} */
  let googleReady;
  /** @param {string} key */
  function loadGoogle(key) {
    if (googleReady) return googleReady;
    if (typeof window.google?.maps?.importLibrary === "function") return Promise.resolve();
    googleReady = new Promise((resolve, reject) => {
      window.__ymapGmapsReady = resolve;
      const s = document.createElement("script");
      s.src = "https://maps.googleapis.com/maps/api/js?key=" + encodeURIComponent(key) + "&v=weekly&loading=async&callback=__ymapGmapsReady";
      s.onerror = () => { s.remove(); googleReady = null; reject(new Error("Google Maps failed to load")); };
      document.head.appendChild(s);
    });
    return googleReady;
  }

  // both maps open on the last part of each path. "Whole path" zooms out to the origin.
  const RUN_SECONDS = 26, START_DWELL = 0.7, WALKER_STEP = 9, FORK_ZOOM = 7;

  // Camera while the clock runs: pans when a walker leaves the inner part of the frame; a drag by the reader
  // hands the camera back until the next Start
  /** @param {MigrationMap} map */
  function makeFollower(map) {
    let on = false, panning = false;
    map.addListener("dragstart", () => { on = false; });
    map.addListener("idle", () => { panning = false; });
    // the frame shrunk by 15 % per side; longitudes go through modulo so a view across the antimeridian keeps its width
    /** @param {MapBounds} b */
    const inner = (b) => {
      const ne = b.getNorthEast(), sw = b.getSouthWest();
      const span = ((ne.lng() - sw.lng()) % 360 + 360) % 360 || 360, dLat = (ne.lat() - sw.lat()) * 0.15, dLng = span * 0.15;
      /** @param {number} x */
      const wrap = (x) => ((x + 180) % 360 + 360) % 360 - 180;
      return new google.maps.LatLngBounds({ lat: sw.lat() + dLat, lng: wrap(sw.lng() + dLng) }, { lat: ne.lat() - dLat, lng: wrap(ne.lng() - dLng) });
    };
    return {
      /** @param {boolean} v */
      set(v) { on = v; },
      /** @param {GeoPosition[]} points */
      keep(points) {
        const b = on && !panning && points.length ? map.getBounds() : null;
        if (!b || points.every((p) => inner(b).contains(p))) return;
        panning = true;
        if (points.length === 1) return map.panTo(points[0]);
        const nb = new google.maps.LatLngBounds();
        points.forEach((p) => nb.extend(p));
        map.panToBounds(nb, 60);
      },
    };
  }

  /** @type {Record<string,string>} */
  const EP_KEY = { paleo: "ymapEpPaleo", meso: "ymapEpMeso", neo: "ymapEpNeo", chalco: "ymapEpChalco", bronze: "ymapEpBronze", iron: "ymapEpIron", medieval: "ymapEpMedieval", modern: "ymapEpModern" };
  /** @param {number} e */
  const epColor = (e) => cssVar("--ep-" + C.EPOCHS[e].key);

  /** @param {GeoPosition} center */
  const mapOptions = (center) => ({
    center, zoom: 4, mapId: D.mapId, mapTypeId: "terrain",
    zoomControl: false, cameraControl: false, mapTypeControl: false,
    streetViewControl: false, rotateControl: false, fullscreenControl: false, scaleControl: true, gestureHandling: "cooperative",
  });

  // Article maps share the toolbar with the atlas. The SDK keeps its native pan, pinch and attribution.
  /** @param {Record<string, string | null>} values @param {boolean} push */
  function routeURL(values, push) {
    const url = new URL(location.href);
    for (const [k, v] of Object.entries(values)) {
      if (v == null) url.searchParams.delete(k); else url.searchParams.set(k, v);
    }
    window.commitMapURL(url, push);
  }
  const routeParams = () => new URLSearchParams(location.search);
  /** @type {ReturnType<typeof mountRouteControls> | null} */
  let routeTools = null;
  /** @param {MigrationMap} map @param {{set(v:boolean):void}} follow @param {(focus:boolean)=>void} fit
   * @param {HTMLButtonElement} focusButton @param {string} nearText @param {ReturnType<typeof makeClock>} clock
   * @param {() => void} restoreCard */
  function mountRouteControls(map, follow, fit, focusButton, nearText, clock, restoreCard) {
    let manual = false, disposed = false, focused = true, big = false, openPanel = false;
    let lastCam = "", frameId = 0;
    const hidden = new Set();
    const flags = [
      ["labels", window.mapText("Подписи веток", "Branch labels")],
      ["points", window.mapText("Точки", "Points")],
      ["walker", window.mapText("Движение по пути", "Route marker")],
      ["legend", window.mapText("Легенда", "Legend")],
    ];
    const render = () => {
      for (const [id] of flags) fig.classList.toggle("map-no-" + id, hidden.has(id));
      fig.classList.toggle("map-full", big);
      map.setOptions({ gestureHandling: big ? "greedy" : "cooperative" });
      focusButton.textContent = focused ? S.ymapFull : nearText;
      tools.sync();
    };
    /** @param {boolean} push */
    function saveCamera(push) {
      if (disposed || !manual) return;
      const center = map.getCenter(), zoom = map.getZoom();
      if (!center || zoom == null) return;
      const coords = [center.lat(), center.lng(), zoom];
      if (!coords.every(Number.isFinite)) return;
      lastCam = coords.map((x) => +x.toFixed(5)).join(",");
      routeURL({ "cam-route": lastCam }, push);
    }
    function queueCamera() {
      if (!manual || disposed || frameId) return;
      frameId = requestAnimationFrame(() => { frameId = 0; saveCamera(false); });
    }
    const manualMove = () => {
      manual = true;
      follow.set(false);
    };
    function fitRoute(near = true) {
      manual = false;
      lastCam = "";
      focused = near;
      fit(near);
      render();
      routeURL({ "cam-route": null, "view-route": near ? null : "all" }, true);
    }
    focusButton.onclick = () => fitRoute(!focused);
    const tools = window.mountMapControls({
      frame, name: "route",
      zoom: (k) => {
        const value = map.getZoom();
        if (value == null) return;
        manualMove();
        map.setZoom(Math.max(0, Math.min(22, value + (k < 1 ? 1 : -1))));
        saveCamera(true);
      },
      reset: () => fitRoute(),
      open: () => openPanel,
      setOpen(on) { openPanel = on; render(); routeURL({ "layers-route": on ? "1" : null }, true); },
      big: () => big,
      expand(on) { big = on; render(); routeURL({ "map-full": on ? "route" : null }, true); },
      layers: flags.map(([key, title]) => ({
        key, title, checked: () => !hidden.has(key),
        toggle(on) {
          if (on) hidden.delete(key); else hidden.add(key);
          render();
          routeURL({ "hide-route": [...hidden].sort().join(",") || null }, true);
        },
      })),
    });
    const abort = new AbortController();
    const signal = abort.signal;
    // A view change made by fitBounds or by the animation must not masquerade as a user drag.
    frame.addEventListener("pointerdown", manualMove, { signal, capture: true });
    frame.addEventListener("wheel", manualMove, { signal, passive: true, capture: true });
    frame.addEventListener("keydown", manualMove, { signal });
    const listeners = [
      map.addListener("dragstart", manualMove),
      map.addListener("bounds_changed", queueCamera),
      map.addListener("idle", () => { saveCamera(false); manual = false; }),
    ];
    function restore() {
      const q = routeParams(), cam = q.get("cam-route") || "", all = q.get("view-route") === "all";
      const coords = cam.split(",").map(Number);
      manual = false;
      if (cam && /^-?\d+(?:\.\d+)?,-?\d+(?:\.\d+)?,\d+(?:\.\d+)?$/.test(cam) &&
          Math.abs(coords[0]) <= 90 && Math.abs(coords[1]) <= 180 && coords[2] <= 22) {
        follow.set(false);
        map.moveCamera({ center: LL(coords[0], coords[1]), zoom: coords[2] });
        lastCam = cam;
      } else if (lastCam || all === focused) {
        lastCam = ""; fit(!all);
      }
      focused = !all;
      openPanel = q.get("layers-route") === "1";
      big = q.get("map-full") === "route";
      hidden.clear();
      for (const key of (q.get("hide-route") || "").split(",")) if (flags.some(([k]) => k === key)) hidden.add(key);
      render();
      clock.restore();
      restoreCard();
    }
    function dispose() {
      disposed = true;
      abort.abort();
      cancelAnimationFrame(frameId);
      for (const listener of listeners) listener?.remove();
      tools.dispose();
      fig.classList.remove("map-full");
      clock.dispose();
    }
    restore();
    return { restore, dispose, focused: () => focused };
  }


  function makeBar() {
    const bar = el("div", "ymap-bar");
    const play = el("button", "tab", "▶ " + S.ymapPlay), stop = el("button", "tab", "■ " + S.ymapStop);
    play.type = stop.type = "button";
    const date = el("span", "ymap-date mono"), km = el("span", "ymap-km mono");
    date.setAttribute("aria-live", "off");
    const range = el("input", "ymap-range");
    range.type = "range"; range.name = "ymap-range"; range.min = "0"; range.max = "1000"; range.value = "0"; range.setAttribute("aria-label", S.ymapProgress);
    bar.append(play, stop, date, km, range);
    frame.after(bar);
    return { play, stop, date, km, range };
  }

  // the canvas is hidden from readers (the page tree carries its branches); the card and the bar stay outside it
  function mapHost() {
    const host = el("div", "ymap-map");
    host.setAttribute("aria-hidden", "true");
    frame.appendChild(host);
    return host;
  }

  // info card over the map for the picked node: age, epoch and the links; returns show(mark, key)
  function makeCard() {
    const card = el("div", "ymap-card");
    card.hidden = true;
    frame.appendChild(card);
    function hide() { card.hidden = true; routeURL({ "pick-route": null }, true); }
    /** @param {RouteMark} m @param {string} key @param {boolean} [restore] */
    const show = (m, key, restore = false) => {
      if (!restore && card.dataset.k === String(key) && !card.hidden) return hide();
      card.dataset.k = key;
      card.replaceChildren();
      const close = el("button", "ymap-card-x", "×");
      close.type = "button"; close.setAttribute("aria-label", S.ymapClose);
      close.addEventListener("click", hide);
      const title = el("b", null, m.text);
      const age = el("div", "mono", m.era + " · " + m.ago);
      const ep = el("div", "dim", S[EP_KEY[C.EPOCHS[m.epoch].key]]);
      ep.style.setProperty("--ep", epColor(m.epoch)); ep.prepend(el("i", "ymap-card-ep"));
      card.append(close, title, age, ep);
      if (D.pages[m.name]) { const a = el("a", null, S.ymapInfoPage); a.href = D.pages[m.name]; card.appendChild(a); }
      if (!m.virtual && !MT) { const a = el("a", null, S.ymapInfoDiscover); a.href = STORY + encodeURIComponent(m.name) + "/story"; a.target = "_blank"; a.rel = "noopener"; card.appendChild(a); }
      card.hidden = false;
      if (!restore) routeURL({ "pick-route": key }, true);
    };
    show.hide = () => { card.hidden = true; };
    return show;
  }

  // Play/stop/slider over a timeline of `total` seconds; the run ends with everything drawn and Start begins again
  /** @param {Pick<ReturnType<typeof makeBar>,"play"|"stop"|"range">} controls @param {number} total @param {(tau:number)=>void} onFrame @param {(playing:boolean)=>void} onState */
  function makeClock({ play, stop, range }, total, onFrame, onState) {
    let tau = 0, origin = 0, playing = false, last = 0, raf = 0, manual = false, sent = 0;
    let restoredTime = false;
    /** @param {boolean} v */
    const state = (v) => { playing = v; if (onState) onState(v); };
    const render = () => {
      onFrame(tau);
      range.value = String(Math.round(tau / total * 1000));
      play.disabled = playing; stop.disabled = !playing;
      if (manual && (!playing || last - sent >= 180)) {
        routeURL({ "time-route": range.value }, false);
        sent = last;
      }
    };
    /** @param {number} now */
    function tick(now) {
      if (!playing) return;
      tau = Math.min(total, tau + (now - last) / 1000);
      last = now;
      if (tau >= total) state(false);
      render();
      if (playing) raf = requestAnimationFrame(tick);
    }
    function start() {
      if (playing) return;
      if (tau >= total) tau = origin;
      state(true); last = performance.now();
      render();
      raf = requestAnimationFrame(tick);
    }
    play.addEventListener("click", () => { manual = true; sent = 0; start(); });
    stop.addEventListener("click", () => { manual = true; state(false); cancelAnimationFrame(raf); render(); });
    range.addEventListener("input", () => { manual = true; state(false); cancelAnimationFrame(raf); tau = Number(range.value) / 1000 * total; render(); });
    const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
    // reduced motion: open on the finished picture, the Start button still animates on request
    function settle() {
      if (!reduced()) return start();
      tau = total; render();
    }
    // another timeline: play it from `at`, or show it at `at` (reduced motion: at the end); a replay starts at `from`
    /** @param {number} newTotal @param {number} at @param {boolean} run */
    function retime(newTotal, at, run, from = 0) {
      manual = restoredTime = false;
      state(false); cancelAnimationFrame(raf);
      total = newTotal; tau = Math.min(at, total); origin = Math.min(from, total);
      if (run && !reduced()) return start();
      if (run) tau = total;
      render();
    }
    function restore() {
      const t = routeParams().get("time-route");
      const explicit = t != null && /^\d{1,4}$/.test(t) && Number(t) <= 1000;
      // Preserve first-load autoplay. Back to a link without a time shows the complete route.
      if (!explicit && !manual && !restoredTime) return;
      manual = false; restoredTime = explicit;
      state(false); cancelAnimationFrame(raf);
      tau = explicit ? Number(t) / 1000 * total : total;
      render();
    }
    function dispose() { manual = false; state(false); cancelAnimationFrame(raf); }
    return { start, settle, retime, restore, dispose };
  }

  // ---- one branch: epoch-coloured path, the walker follows the legs; at its end the fork of child branches ----

  /** @param {HTMLElement} host @param {number[]} at */
  async function googleRenderer(host, at) {
    const { Map, Polyline } = await google.maps.importLibrary("maps");
    const { AdvancedMarkerElement } = await google.maps.importLibrary("marker");
    const map = new Map(host, mapOptions(LL(at[0], at[1])));
    /** @type {SingleRoute} */
    let route;
    /** @type {Overlay[]} */
    let layer = [];
    /** @type {Overlay[]} */
    let fork = [];
    /** @type {{pts:number[][],ll:GeoPosition[],walked:MigrationLine}[]} */
    let runs = [];
    /** @type {HTMLElement[]} */
    let nodes = [];
    /** @param {Overlay[]} xs */
    const drop = (xs) => { for (const x of xs) { if ("setMap" in x) x.setMap(null); else x.map = null; } return []; };
    /** @type {(()=>void)|null} */
    let unclamp = null;
    /** @param {boolean} focus */
    const fit = (focus) => {
      if (unclamp) unclamp();
      const bounds = new google.maps.LatLngBounds();
      for (const p of focus ? C.focusPath(route.path, D.now) : route.path) bounds.extend(LL(p[0], p[1]));
      map.fitBounds(bounds, { top: 40, left: 40, bottom: 40, right: 150 });
    };
    // no closer than FORK_ZOOM (a child's own leg is often a few dozen km); no idle comes when the camera stays, hence the timer
    /** @param {number} i */
    const fitFrom = (i) => {
      const bounds = new google.maps.LatLngBounds();
      route.path.slice(i).forEach((p) => bounds.extend(LL(p[0], p[1])));
      if (unclamp) unclamp();
      map.setOptions({ maxZoom: FORK_ZOOM });
      const h = google.maps.event.addListenerOnce(map, "idle", () => unclamp?.());
      const timer = setTimeout(() => unclamp?.(), 1000);
      unclamp = () => { h.remove(); clearTimeout(timer); map.setOptions({ maxZoom: null }); unclamp = null; };
      map.fitBounds(bounds, { top: 60, left: 60, bottom: 60, right: 150 });
    };
    const walkerEl = el("div", "ymap-walker");
    const walker = new AdvancedMarkerElement({ map, position: LL(at[0], at[1]), content: walkerEl, zIndex: 100 });
    const follow = makeFollower(map);
    /** @param {SingleRoute} rt */
    function setRoute(rt) {
      route = rt;
      layer = drop(layer); fork = drop(fork);
      // one pair of polylines per epoch run: the faint full run and the walked part on top
      runs = rt.runs.map((r) => {
        const color = epColor(r.epoch), ll = r.pts.map((p) => (LL(p[0], p[1])));
        // dots, not dashes: dashes already lead to the children at the fork
        /** @param {number} opacity @param {number} scale */
        const dots = (opacity, scale) => ({ strokeOpacity: 0, icons: [{ icon: { path: google.maps.SymbolPath.CIRCLE, fillColor: color, fillOpacity: opacity, strokeOpacity: 0, scale }, offset: "0", repeat: "9px" }] });
        layer.push(new Polyline({ map, geodesic: true, path: ll, strokeColor: color, strokeOpacity: 0.35, strokeWeight: 3, clickable: false, ...(r.est ? dots(0.45, 2) : {}) }));
        const walked = new Polyline({ map, geodesic: true, path: [], strokeColor: color, strokeOpacity: 1, strokeWeight: 5, zIndex: 10, clickable: false, ...(r.est ? dots(1, 2.5) : {}) });
        layer.push(walked);
        return { pts: r.pts, ll, walked };
      });
      const sides = C.labelSides(rt.marks);
      nodes = rt.marks.map((m, k) => {
        const node = el("div", "ymap-node ymap-node--" + "rltb"[sides[k]]);
        node.style.setProperty("--ep", epColor(m.epoch));
        node.appendChild(el("span", "ymap-dot"));
        const a = el("button", "ymap-tag", m.text);
        a.type = "button"; a.title = m.title;
        a.addEventListener("click", () => rt.onPick?.(k));
        node.appendChild(a);
        layer.push(new AdvancedMarkerElement({ map, position: LL(m.lat, m.lng), content: node, zIndex: 5 + k }));
        return node;
      });
    }
    // dashed lines from the branch's end to each child's end; shown once the walker is there
    /** @param {RouteKid[]} kids @param {(kid:RouteKid)=>void} onPick @param {boolean} visible */
    function setFork(kids, onPick, visible) {
      fork = drop(fork);
      const sides = C.labelSides([...route.marks, ...kids.map((kid) => kid.end)]).slice(route.marks.length);
      kids.forEach((kid, i) => {
        if (!kid.pts.length) return;
        const color = brColor(i);
        fork.push(new Polyline({ map: visible ? map : null, geodesic: true, path: kid.pts.map((p) => LL(p[0], p[1])), strokeOpacity: 0, zIndex: 6, clickable: false,
          icons: [{ icon: { path: "M 0,-1 0,1", strokeColor: color, strokeOpacity: 0.95, strokeWeight: 3, scale: 2 }, offset: "0", repeat: "10px" }] }));
        const node = el("div", "ymap-node ymap-node--" + "rltb"[sides[i]] + " ymap-end ymap-kid");
        node.style.setProperty("--br", color);
        node.appendChild(el("span", "ymap-dot"));
        const tag = el("button", "ymap-tag", kid.name + " · " + C.group(kid.n));
        tag.type = "button"; tag.title = fmt(S.ymapKidGo, { name: kid.name });
        tag.addEventListener("click", () => onPick(kid));
        node.appendChild(tag);
        fork.push(new AdvancedMarkerElement({ map: visible ? map : null, position: LL(kid.end.lat, kid.end.lng), content: node, zIndex: 30 + i }));
      });
    }
    /** @param {boolean} v */
    const showFork = (v) => { for (const x of fork) { if ("setMap" in x) x.setMap(v ? map : null); else x.map = v ? map : null; } };
    return {
      map, fit, fitFrom, follow, setRoute, setFork, showFork,
      /** @param {GeoPosition} pos @param {number} d @param {number} reached @param {number} epoch */
      draw(pos, d, reached, epoch) {
        walker.position = LL(pos.lat, pos.lng);
        follow.keep([LL(pos.lat, pos.lng)]);
        walkerEl.style.setProperty("--ep", epColor(epoch));
        for (const r of runs) {
          const n = r.pts.findIndex((p) => p[3] > d);
          r.walked.setPath(n < 0 ? r.ll : n === 0 ? [] : r.ll.slice(0, n).concat([LL(pos.lat, pos.lng)]));
        }
        nodes.forEach((n, k) => {
          n.classList.toggle("is-passed", k <= reached);
          n.classList.toggle("is-current", k === reached);
        });
      },
    };
  }

  /** @param {RouteRecord} rec @param {RouteLookup} geom @returns {SingleRoute} */
  function route(rec, geom) {
    const a = C.assemble(rec, geom);
    const sm = C.smooth(a.path, 8);
    const items = [a.start, ...a.nodes];
    const marks = items.map((n, k) => {
      const i = sm.index[n.i], p = sm.path[i];
      const text = k === 0 ? n.name : n.name + ("label" in n && n.label ? " (" + n.label + ")" : "");
      const y = year(n.tmrca), est = a.estFrom != null && k > a.estFrom;
      return { name: n.name, virtual: k === 0, lat: p[0], lng: p[1], i, text, era: y.era, ago: y.ago, epoch: C.epochAt(n.tmrca), est, title: text + ", " + y.era + ", " + y.ago + (est ? " · " + S.ymapEstMark : "") };
    });
    const estD = a.estAt == null ? Infinity : sm.path[sm.index[a.estAt]][3];
    const rt = { path: sm.path, marks, names: items.map((n) => n.name), runs: C.splitByEpoch(sm.path, estD), total: sm.path[sm.path.length - 1][3] };
    return { ...rt, tl: C.timeline(rt.path, marks.map((m) => m.i)) };
  }

  /** @param {string} slug */
  const pageOf = (slug) => "/" + D.lang + (MT ? "/mt-clade/" : "/clade/") + slug + "/";

  // a child's own part of the path: from where it leaves the parent's path (item names) to its end; null without one
  /** @param {SingleRoute | MultiRoute} parent @param {ChildEntry} entry @param {RouteFile} file @param {SingleRoute} rt */
  function forkOf(parent, [name, slug, n], file, rt) {
    const at = C.forkAt(parent.names, rt.names);
    if (at >= rt.marks.length - 1) return null;
    // Discover's overview and detailed maps can place the same ancestor hundreds of kilometres apart.
    const a = parent.marks[parent.names.indexOf(rt.names[at])], b = rt.marks[at];
    const join = !MT || (a && C.haversine([a.lat,a.lng], [b.lat,b.lng]) < 0.05);
    return { name, slug, n, file, rt, at, pts: join ? rt.path.slice(b.i) : [], end: rt.marks[rt.marks.length - 1] };
  }

  // #ymap=<child>,<grandchild>: the levels opened below the page's branch
  const HASH_RE = /^#ymap(=|$)/;
  const hashTrail = () => (HASH_RE.test(location.hash) ? location.hash.slice(6).split(",").filter((x) => /^[a-z0-9-]+$/.test(x)) : []);

  // first: { name, slug, file } of the page's branch; files: slug → Promise of /data/ymap/ (mtmap/) <slug>.json
  /** @param {RoutePage} first @param {Awaited<ReturnType<typeof googleRenderer>>} renderer @param {(f:RouteFile)=>RouteLookup} geomOf @param {(slug:string)=>Promise<RouteFile>} files */
  function mountSingle(first, renderer, geomOf, files) {
    const lead = MT && fig.closest("section")?.querySelector(".sec-head p");
    const { play, stop, date, km, range } = makeBar();
    const zoom = el("button", "tab", S.ymapFull);
    zoom.type = "button";
    const focused = () => routeTools?.focused() ?? (routeParams().get("view-route") !== "all");
    const forkStarts = new Map();
    /** @param {boolean} near */
    function fitLevel(near) {
      const start = forkStarts.get(cur.slug);
      if (near && start != null) renderer.fitFrom(start);
      else renderer.fit(near);
    }
    play.parentNode?.insertBefore(zoom, date);
    const trailEl = el("p", "ymap-trail"), kidsEl = el("div", "ymap-kids");
    trailEl.hidden = kidsEl.hidden = true;
    const legend = el("ul", "ymap-epochs");
    fig.append(trailEl, kidsEl, el("p", "dim ymap-epochs-lead ymap-epochs-title", S.ymapEpochs), legend);
    const showCard = makeCard();
    /** @type {RouteLevel[]} */
    const trail = [];
    /** @type {RouteLevel} */
    let cur;
    let chips = new Map(), atEnd = false;
    /** @type {RouteKid[]} */
    let kids = [];

    /** @param {SingleRoute} rt */
    function setLegend(rt) {
      legend.replaceChildren();
      const present = [...new Set(rt.runs.map((r) => r.epoch))].sort((a, b) => a - b);
      chips = new Map(present.map((e) => {
        const li = el("li");
        li.style.setProperty("--ep", epColor(e));
        li.appendChild(el("i"));
        li.appendChild(el("span", null, S[EP_KEY[C.EPOCHS[e].key]]));
        legend.appendChild(li);
        return [e, li];
      }));
      if (rt.runs.some((r) => r.est)) legend.appendChild(el("li", "ymap-est-chip", S.ymapEstLegend));
    }

    function setTrail() {
      trailEl.replaceChildren();
      trailEl.hidden = trail.length < 2;
      trail.forEach((lv, i) => {
        if (i) trailEl.append(" → ");
        if (lv === cur) { const b = el("b", null, lv.name); b.tabIndex = -1; trailEl.appendChild(b); return; }
        const b = el("button", "ymap-crumb", lv.name);
        b.type = "button";
        b.addEventListener("click", () => { trail.length = i + 1; enter(lv, null); fitLevel(focused()); focusTrail(); syncHash(); });
        trailEl.appendChild(b);
      });
    }

    // the clicked chip or crumb is gone with the redraw: focus the current crumb, or Start back at the top level
    const focusTrail = () => { const b = trailEl.querySelector("b"); (b && !trailEl.hidden ? b : play).focus({ preventScroll: true }); };

    function setKids() {
      kidsEl.replaceChildren();
      kidsEl.hidden = !kids.length;
      if (!kids.length) return;
      const ul = el("ul", "ymap-branches");
      kids.forEach((kid, i) => {
        const li = el("li");
        li.style.setProperty("--br", brColor(i));
        li.appendChild(el("i"));
        const b = el("button", "ymap-crumb", kid.name + " · " + C.group(kid.n));
        b.type = "button"; b.title = fmt(S.ymapKidGo, { name: kid.name });
        b.addEventListener("click", () => descend(kid));
        const a = el("a", "ymap-kid-page", "↗");
        a.href = pageOf(kid.slug); a.title = S.ymapInfoPage; a.setAttribute("aria-label", S.ymapInfoPage + ": " + kid.name);
        li.append(b, a);
        ul.appendChild(li);
      });
      kidsEl.append(el("p", "dim ymap-epochs-lead", S.ymapKids), ul);
    }

    const routes = new Map();
    /** @param {RouteLevel} lv @param {ChildEntry} k @param {RouteFile} file */
    function kidOf(lv, k, file) {
      const slug = k[1];
      if (routes.get(slug) === null) return null;
      if (!routes.has(slug)) {
        try { routes.set(slug, route(file.b, geomOf(file))); } catch (e) { console.error("ymap:", slug, e); routes.set(slug, null); return null; }
      }
      try {
        const kid = forkOf(lv.rt, k, file, routes.get(slug));
        if (kid) D.pages[kid.name] = pageOf(slug);
        if (kid?.pts.length) forkStarts.set(slug, kid.rt.marks[kid.at].i);
        return kid;
      } catch (e) {
        console.error("ymap:", slug, e);
        return null;
      }
    }

    /** @param {RouteLevel} lv */
    const kidsOf = (lv) => lv.kids || (lv.kids = loadKids(lv).catch((e) => { lv.kids = null; throw e; }));
    const syncHash = (push = true) => {
      if (trail.length <= 1 && !HASH_RE.test(location.hash)) return;
      const link = new URL(location.href);
      openedTrail = trail.slice(1).map((l) => l.slug).join(",");
      link.hash = "ymap" + (openedTrail ? "=" + openedTrail : "");
      if (push) for (const k of ["time-route", "cam-route", "pick-route"]) link.searchParams.delete(k);
      window.commitMapURL(link, push);
    };

    /** @param {RouteLevel} lv */
    async function loadKids(lv) {
      const list = lv.file.k || [];
      const got = await Promise.all(list.map((k) => files(k[1]).catch(() => null)));
      return list.map((k, i) => (got[i] ? kidOf(lv, k, got[i]) : null)).filter(x => x != null);
    }

    // show a level: play it from tau `from`, or show it finished when from is null; a replay starts where the branch's letter appears
    /** @param {RouteLevel} lv @param {number|null} from */
    function enter(lv, from) {
      cur = lv;
      if (lead) {
        const boundary = lv.file.b[3];
        const intro = boundary == null ? S.ymapLeadMt : fmt(S.ymapLeadMtEst, { from: lv.file.b[2][boundary - 1][0] });
        lead.textContent = intro + (lv.file.k ? " " + S.ymapForkNote : "");
      }
      cur.rt.onPick = (k) => showCard(cur.rt.marks[k], cur.slug + "|" + k);
      showCard.hide();
      renderer.setRoute(cur.rt);
      setLegend(cur.rt); setTrail();
      kids = []; setKids();
      atEnd = false;
      const origin = C.reachedAt(cur.rt.tl, C.letterAt(cur.rt.names));
      clock.retime(cur.rt.tl.total, from == null ? cur.rt.tl.total : Math.max(from, origin), from != null, origin);
      kidsOf(lv).then((ks) => {
        if (cur !== lv) return;
        kids = ks;
        renderer.setFork(kids, descend, atEnd);
        setKids();
      }).catch((e) => console.error("ymap:", e));
    }

    /** @param {RouteKid} kid */
    function descend(kid) {
      const lv = { name: kid.name, slug: kid.slug, file: kid.file, rt: kid.rt };
      trail.push(lv);
      enter(lv, kid.pts.length ? C.reachedAt(lv.rt.tl, kid.at) : 0);
      fitLevel(focused());
      focusTrail();
      syncHash();
    }

    const clock = makeClock({ play, stop, range }, 1, (tau) => {
      if (!cur) return;
      const rt = cur.rt, s = C.stateAt(rt.tl, tau), pos = C.locate(rt.path, s.d), epoch = C.epochAt(pos.t);
      renderer.draw(pos, s.d, s.reached, epoch);
      const end = s.reached === rt.marks.length - 1;
      if (end !== atEnd) { atEnd = end; renderer.showFork(end); }
      chips.forEach((li, e) => li.classList.toggle("is-current", e === epoch));
      const y = year(pos.t);
      date.textContent = "≈ " + y.era + " · " + y.ago + " · " + S[EP_KEY[C.EPOCHS[epoch].key]];
      km.textContent = fmt(S.ymapKm, { d: C.group(Math.round(s.d)), total: C.group(Math.round(rt.total)) });
    }, (playing) => renderer.follow.set(playing));

    // a shared link opens on its level, finished; a level that is gone from the data ends the walk down
    /** @param {string[]} slugs */
    async function restore(slugs) {
      let last = null;
      for (const slug of slugs) {
        const at = cur, kid = (await kidsOf(at)).find((x) => x.slug === slug);
        if (cur !== at || !range.isConnected) return;
        if (!kid) break;
        const lv = { name: kid.name, slug: kid.slug, file: kid.file, rt: kid.rt };
        trail.push(lv);
        enter(lv, null);
        last = kid;
      }
      if (last) fitLevel(focused());
      syncHash(false);
    }

    const lv = { name: first.name, slug: first.slug, file: first.file, rt: route(first.file.b, geomOf(first.file)) };
    trail.push(lv);
    const want = hashTrail();
    enter(lv, want.length ? null : 0);
    renderer.fit(true);
    const setup = () => {
      if (!range.isConnected) return;
      routeTools = mountRouteControls(renderer.map, renderer.follow, fitLevel, zoom, S.ymapNear, clock, () => {
        const key = routeParams().get("pick-route");
        const idx = cur.rt.marks.findIndex((_, i) => cur.slug + "|" + i === key);
        if (key && idx >= 0) showCard(cur.rt.marks[idx], key, true); else showCard.hide();
      });
    };
    if (want.length) restore(want).then(setup).catch((e) => console.error("ymap:", e));
    else setup();
  }

  // ---- several branches on one map, one calendar clock ----

  /** @param {number} r */
  function branchAt(r) {
    if (D.mode !== "multi") throw new Error("Expected multiple routes");
    return D.branches[r];
  }

  // the compare page passes its own colours so a branch keeps the one it has in the tables
  /** @param {number} i */
  const brColor = (i) => (D.colors && resolved(D.colors[i % D.colors.length])) || cssVar("--br-" + (i % 5));

  /** @param {RouteRecord} rec @param {RouteLookup} geom */
  function branchRoute(rec, geom) {
    const a = C.assemble(rec, geom);
    const sm = C.smooth(a.path, 8);
    const path = C.monotonic(sm.path);
    const items = [a.start, ...a.nodes];
    const idx = items.map((n) => sm.index[n.i]);
    const marks = items.map((n, k) => {
      const i = idx[k], p = path[i], y = year(p[2]);
      const text = k === 0 ? n.name : n.name + ("label" in n && n.label ? " (" + n.label + ")" : "");
      return { name: n.name, virtual: k === 0, text, lat: p[0], lng: p[1], i, t: p[2], era: y.era, ago: y.ago, epoch: C.epochAt(p[2]), key: (k ? n.name + "|" + rec[2][k - 1][1] : "s|" + n.name) };
    });
    return { path, marks, names: items.map((n) => n.name), segs: rec[2].map((n, k) => ({ id: n[1], a: idx[k], b: idx[k + 1], ...(rec[3] != null && k >= rec[3] ? { est: true } : {}) })) };
  }

  // Measure the actual marker positions after the SDK has projected them at the current zoom.
  /** @param {HTMLElement} host @param {MigrationMap} map @param {HTMLElement[]} ends */
  function watchEndLabels(host, map, ends) {
    const items = ends.map(node => {
      const guide = el("i", "ymap-guide");
      node.prepend(guide);
      return { node, guide, tag: /** @type {HTMLButtonElement} */ (node.querySelector(".ymap-tag")) };
    });
    let task = 0;
    function arrange() {
      task = 0;
      const frame = host.getBoundingClientRect();
      const points = items.map(({ node, tag }, i) => {
        const r = node.getBoundingClientRect();
        return { x: r.left + r.width / 2 - frame.left, y: r.top + r.height / 2 - frame.top,
          w: tag.offsetWidth, h: tag.offsetHeight, offset: (i - (ends.length - 1) / 2) * WALKER_STEP };
      });
      // Leave space for the map attribution.
      C.endLabels(points, frame.width, frame.height - 24).forEach((box, i) => {
        const { tag, guide } = items[i];
        guide.hidden = !box;
        tag.style.visibility = box ? "" : "hidden";
        if (!box) return;
        const { x, y } = points[i];
        Object.assign(tag.style, { left: "calc(50% + " + (box.left - x) + "px)", top: "calc(50% + " + (box.top - y) + "px)",
          right: "auto", bottom: "auto", transform: "none" });
        guide.style.width = Math.hypot(box.dx, box.dy) + "px";
        guide.style.transform = "rotate(" + Math.atan2(box.dy, box.dx) + "rad)";
      });
    }
    const schedule = () => { if (!task) task = requestAnimationFrame(arrange); };
    const resize = new ResizeObserver(schedule);
    resize.observe(host);
    for (const { tag } of items) resize.observe(tag);
    const events = [map.addListener("bounds_changed", schedule), map.addListener("idle", schedule)];
    schedule();
    return () => { resize.disconnect(); for (const event of events) event?.remove(); cancelAnimationFrame(task); };
  }

  /** @param {HTMLElement} host @param {MultiScene} scene */
  async function multiRenderer(host, scene) {
    const { Map, Polyline } = await google.maps.importLibrary("maps");
    const { AdvancedMarkerElement } = await google.maps.importLibrary("marker");
    const map = new Map(host, mapOptions({ lat: 45, lng: 40 }));
    // Fit each branch separately so a recent branch cannot hide an older one.
    /** @param {boolean} focus */
    const fit = (focus) => {
      const bounds = new google.maps.LatLngBounds();
      for (const r of scene.routes) {
        for (const p of focus ? C.focusPath(r.path, D.now) : r.path) bounds.extend(LL(p[0], p[1]));
      }
      if (scene.geometry) C.mainPolygons(scene.geometry).forEach((poly) => poly[0].forEach(([lng, lat]) => bounds.extend({ lat, lng })));
      map.fitBounds(bounds, { top: 40, left: 40, bottom: 40, right: 60 });
    };
    if (scene.geometry) {
      map.data.addGeoJson({ type: "Feature", geometry: scene.geometry });
      map.data.setStyle({ fillColor: accent(), fillOpacity: 0.28, strokeColor: accent(), strokeOpacity: 0.95, strokeWeight: 2.5, clickable: false });
    }
    fit(true);
    // ftdnastat's estimate (mt tails) is dotted, as on a branch page
    /** @param {number[][]} pts @param {string} color @param {number} opacity @param {number} weight @param {number} z @param {boolean} [est] */
    const line = (pts, color, opacity, weight, z, est) => new Polyline({ map, geodesic: true, path: pts.map((p) => (LL(p[0], p[1]))), strokeColor: color, strokeOpacity: opacity, strokeWeight: weight, zIndex: z, clickable: false,
      ...(est ? { strokeOpacity: 0, icons: [{ icon: { path: google.maps.SymbolPath.CIRCLE, fillColor: color, fillOpacity: opacity, strokeOpacity: 0, scale: weight / 2 }, offset: "0", repeat: "9px" }] } : {}) });
    const trunk = cssVar("--trunk");
    const shared = scene.plan.shared.map((s) => {
      const o = s.owners[0], path = scene.routes[o.r].path;
      line(C.prefix(path, o.a, o.b, 1), trunk, 0.35, 3, 1, s.est);
      return { ...s, walked: line([], trunk, 1, 5, 2, s.est) };
    });
    const own = scene.plan.own.map((runs, r) => runs.map((run) => {
      line(C.prefix(scene.routes[r].path, run.a, run.b, 1), brColor(r), 0.4, 3, 3, run.est);
      return { ...run, walked: line([], brColor(r), 1, 5, 4, run.est) };
    }));
    /** @param {HTMLElement} content @param {GeoPosition} mark @param {number} z */
    const place = (content, mark, z) => new AdvancedMarkerElement({ map, position: LL(mark.lat, mark.lng), content, zIndex: z });
    const dots = scene.dots.map((d) => {
      const b = el("button", "ymap-pip"); b.type = "button"; b.title = d.mark.text + ", " + d.mark.era;
      b.style.setProperty("--br", brColor(d.r));
      b.addEventListener("click", () => scene.onPick(d.mark));
      place(b, d.mark, 5);
      return b;
    });
    const sides = C.labelSides(scene.ends.map((e) => e.mark));
    const ends = scene.ends.map((e, k) => {
      const node = el("div", "ymap-node ymap-node--" + "rltb"[sides[k]] + " ymap-end");
      node.style.setProperty("--br", brColor(e.r));
      node.appendChild(el("span", "ymap-dot"));
      const tag = el("button", "ymap-tag", e.mark.name);
      tag.type = "button"; tag.title = e.mark.text + ", " + e.mark.era;
      tag.addEventListener("click", () => scene.onPick(e.mark));
      node.appendChild(tag);
      place(node, e.mark, 20 + k);
      return node;
    });
    const n = scene.routes.length;
    const walkers = scene.routes.map((rt, r) => {
      const w = el("div", "ymap-walker");
      w.style.setProperty("--br", brColor(r));
      w.style.setProperty("--off", (r - (n - 1) / 2) * WALKER_STEP + "px");
      w.style.display = "none";
      const m = new AdvancedMarkerElement({ map, position: LL(rt.path[0][0], rt.path[0][1]), content: w, zIndex: 100 + r });
      return { w, m };
    });
    const follow = makeFollower(map);
    // per branch: dashed lines to its children's ends, shown once its walker is parked at the end; a click opens
    // the branch page walked down into that child
    /** @type {{items:Overlay[], shown:boolean}[]} */
    const forks = scene.routes.map(() => ({ items: [], shown: false }));
    // unlabelled on the map (the children of several branches crowd one spot); the labelled list is under the map
    /** @param {MultiForks} list */
    function setForks(list) {
      for (const f of forks) {
        for (const item of f.items) { if ("setMap" in item) item.setMap(null); else item.map = null; }
        f.items = [];
      }
      list.forEach(({ r, kid }) => {
        if (!kid.pts.length) return;
        const color = brColor(r), on = forks[r].shown ? map : null;
        const lineEl = new Polyline({ map: on, geodesic: true, path: kid.pts.map((p) => LL(p[0], p[1])), strokeOpacity: 0, zIndex: 6, clickable: false,
          icons: [{ icon: { path: "M 0,-1 0,1", strokeColor: color, strokeOpacity: 0.85, strokeWeight: 3, scale: 2 }, offset: "0", repeat: "10px" }] });
        const a = el("a", "ymap-pip");
        a.style.setProperty("--br", color);
        a.href = kidHref(r, kid);
        a.title = kid.name + " · " + C.group(kid.n);
        a.setAttribute("aria-label", fmt(S.ymapKidGo, { name: kid.name }));
        forks[r].items.push(lineEl, new AdvancedMarkerElement({ map: on, position: LL(kid.end.lat, kid.end.lng), content: a, zIndex: 15 }));
      });
    }
    return {
      map, fit, follow, setForks, watchLabels: () => watchEndLabels(host, map, ends),
      /** @param {number} year @param {ReturnType<MigrationCore["locateAt"]>[]} locs */
      draw(year, locs) {
        follow.keep(locs.filter((l) => l.started).map((l) => LL(l.lat, l.lng)));
        locs.forEach((loc, r) => {
          walkers[r].w.style.display = loc.started ? "" : "none";
          walkers[r].m.position = LL(loc.lat, loc.lng);
          for (const run of own[r]) run.walked.setPath(C.prefix(scene.routes[r].path, run.a, run.b, loc.started ? C.fraction(scene.routes[r].path, run.a, run.b, loc.d) : 0).map((p) => (LL(p[0], p[1]))));
        });
        for (const s of shared) {
          const f = Math.max(...s.owners.map((o) => (locs[o.r].started ? C.fraction(scene.routes[o.r].path, o.a, o.b, locs[o.r].d) : 0)));
          const o = s.owners[0];
          s.walked.setPath(C.prefix(scene.routes[o.r].path, o.a, o.b, f).map((p) => (LL(p[0], p[1]))));
        }
        dots.forEach((d, k) => d.classList.toggle("is-passed", year >= scene.dots[k].mark.t));
        ends.forEach((e, k) => e.classList.toggle("is-passed", year >= scene.ends[k].mark.t));
        forks.forEach((f, r) => {
          const p = scene.routes[r].path, on = year >= p[p.length - 1][2];
          if (on === f.shown) return;
          f.shown = on;
          for (const x of f.items) { if ("setMap" in x) x.setMap(on ? map : null); else x.map = on ? map : null; }
        });
      },
    };
  }

  /** @param {number} r @param {RouteKid} kid */
  const kidHref = (r, kid) => pageOf(branchAt(r).slug) + "#ymap=" + kid.slug;

  // under the map: per branch, its children as links to the branch page walked down into them
  /** @param {MultiForks} list */
  function forkList(list) {
    if (!list.length) return;
    const box = el("div", "ymap-kids"), ul = el("ul", "ymap-branches");
    for (const { r, kid } of list) {
      const li = el("li");
      li.style.setProperty("--br", brColor(r));
      li.appendChild(el("i"));
      const a = el("a", null, branchAt(r).name + " → " + kid.name + " · " + C.group(kid.n));
      a.href = kidHref(r, kid); a.title = fmt(S.ymapKidGo, { name: kid.name });
      li.appendChild(a);
      ul.appendChild(li);
    }
    box.append(el("p", "dim ymap-epochs-lead", S.ymapKidsMulti), ul);
    // Keep sample shares above the separate worldwide counts, even when the child list is long.
    fig.append(box);
  }

  // Common mt branches can have dozens of children. Fetch them only when the reader opens the list.
  /** @param {()=>Promise<MultiForks>} load @param {(items:MultiForks)=>void} apply @param {()=>boolean} alive */
  function forkToggle(load, apply, alive) {
    const button = selectedSet === "common" ? el("button", "tab ymap-more") : null;
    /** @type {Promise<MultiForks> | undefined} */
    let request;
    /** @type {boolean | undefined} */
    let expanded;
    let version = 0;
    function sync() {
      const show = !button || routeParams().get("children-route") === "1";
      if (expanded === show) return;
      expanded = show;
      const token = ++version;
      if (button) {
        button.textContent = show ? S.ymapHideKids : S.ymapShowKids;
        button.setAttribute("aria-expanded", String(show));
      }
      if (!show) {
        fig.querySelector(".ymap-kids")?.remove();
        apply([]);
        return;
      }
      request ??= load();
      request.then(list => {
        if (!alive() || token !== version) return;
        if (button && !list.length) button.hidden = true;
        apply(list);
        forkList(list);
      }).catch(e => { request = undefined; console.error("ymap:", e); });
    }
    if (button) {
      button.type = "button";
      button.onclick = () => { routeURL({ "children-route": expanded ? null : "1" }, true); sync(); };
      fig.append(button);
    }
    sync();
    return sync;
  }

  /** @param {MultiRoute[]} routes @param {RouteOutline|null} outline @param {(scene:MultiScene)=>ReturnType<typeof multiRenderer>} renderer @param {(()=>Promise<MultiForks>) | null} loadForks */
  function mountMulti(routes, outline, renderer, loadForks, alive = () => true) {
    const now = D.now;
    const scale = C.routeScale(routes, now);
    const endNames = new Set(routes.map((r) => r.marks[r.marks.length - 1].name));
    const seen = new Set();
    /** @type {MultiDot[]} */
    const dots = [];
    routes.forEach((rt, r) => rt.marks.forEach((m, k) => {
      if (k === rt.marks.length - 1 || endNames.has(m.name) || seen.has(m.key)) return;
      seen.add(m.key); dots.push({ r, mark: m });
    }));
    const ends = routes.map((rt, r) => ({ r, mark: rt.marks[rt.marks.length - 1] }));
    const showCard = makeCard();
    /** @type {MultiScene} */
    const scene = { routes, geometry: outline && D.mode === "multi" && D.precision != null ? C.outlineGeoJson(outline, D.precision) : null, dots, ends,
      plan: C.planRuns(routes), onPick: m => showCard(m, m.key) };
    return renderer(scene).then((rend) => {
      if (!alive()) return;
      const { play, stop, date, km, range } = makeBar();
      km.remove();
      const zoom = el("button", "tab", S.ymapFull);
      zoom.type = "button";

      play.parentNode?.insertBefore(zoom, date);
      const total = START_DWELL + RUN_SECONDS;
      const clock = makeClock({ play, stop, range }, total, (tau) => {
        const u = Math.min(1, Math.max(0, (tau - START_DWELL) / RUN_SECONDS)), yr = scale.toYear(u);
        rend.draw(yr, routes.map((rt) => C.locateAt(rt.path, yr)));
        const y = year(yr);
        date.textContent = "≈ " + y.era + " · " + y.ago + " · " + S[EP_KEY[C.EPOCHS[C.epochAt(yr)].key]];
      }, (playing) => rend.follow.set(playing));
      clock.settle();
      const controls = mountRouteControls(rend.map, rend.follow, rend.fit, zoom, S.ymapFocus, clock, () => {
        const key = routeParams().get("pick-route");
        const mark = key && [...dots, ...ends].find((item) => item.mark.key === key)?.mark;
        if (mark) showCard(mark, mark.key, true); else showCard.hide();
      });
      const stopLabels = rend.watchLabels();
      const kids = loadForks ? forkToggle(loadForks, rend.setForks, alive) : null;
      routeTools = { ...controls, restore() { controls.restore(); kids?.(); }, dispose() { stopLabels(); controls.dispose(); } };
    });
  }

  // gen: the Y/mt switch starts a new load; a load overtaken by a newer one stops at its next await
  let gen = 0;
  let openedTrail = hashTrail().join(",");
  /** @param {Element} gate */
  async function openMulti(gate) {
    if (D.mode !== "multi") return;
    const my = ++gen, data = DATA, branches = D.branches;
    if (!branches.length) throw new Error("no branches");
    const root = await getRoot(data);
    const [files, outline] = await Promise.all([
      Promise.all(branches.map((b) => getFile(data + "/" + b.slug + ".json"))),
      D.outline ? /** @type {Promise<RouteOutline>} */ (window.ftdJson("/data/outline/" + D.outline + ".json")) : null,
      loadGoogle(D.key),
    ]);
    if (my !== gen) return;
    const geomOf = (/** @type {RouteFile} */ f) => (/** @type {string} */ id) => f.g[id] || root.g[id];
    const routes = files.map((f) => branchRoute(f.b, geomOf(f)));
    // a child that is itself a branch of this map already has its own path here
    const onMap = new Set(branches.map((b) => b.slug));
    /** @param {string} slug */
    const fetchFile = (slug) => getFile(data + "/" + slug + ".json");
    const loadForks = async () => {
      const jobs = files.flatMap((f, r) => (f.k || []).filter((k) => !onMap.has(k[1])).map(async (k) => {
        try {
          const kf = await fetchFile(k[1]), kid = forkOf(routes[r], k, kf, route(kf.b, geomOf(kf)));
          return kid && { r, kid };
        } catch (e) { console.error("ymap:", k[1], e); return null; }
      }));
      const list = (await Promise.all(jobs)).filter(x => x != null).sort((a, b) => a.r - b.r || b.kid.n - a.kid.n);
      return my === gen ? list : [];
    };
    gate.remove();
    const host = mapHost();
    const more = files.some(f => f.k?.some(k => !onMap.has(k[1])));
    await mountMulti(routes, outline, (scene) => multiRenderer(host, scene), more ? loadForks : null, () => my === gen);
  }

  /** @param {Element} gate */
  async function openSingle(gate) {
    if (D.mode !== "single") return;
    const my = ++gen;
    const files = (/** @type {string} */ slug) => getFile(DATA + "/" + slug + ".json");
    const [file, root] = await Promise.all([files(D.slug), getRoot(DATA), loadGoogle(D.key)]);
    const geomOf = (/** @type {RouteFile} */ f) => (/** @type {string} */ id) => f.g[id] || root.g[id];
    if (my !== gen) return;
    const at = C.decodePolyline(geomOf(file)(file.b[2][0][1]))[0];
    gate.remove();
    const host = mapHost();
    const renderer = await googleRenderer(host, at);
    if (my === gen) mountSingle({ name: D.name, slug: D.slug, file }, renderer, geomOf, files);
  }

  async function open() {
    const gate = frame.querySelector(".ymap-gate");
    if (!gate) return;
    try {
      if (!window.ftdJson) await import("/assets/page-data.js");
      await (D.mode === "multi" ? openMulti(gate) : openSingle(gate));
    } catch (e) {
      const message = gate.querySelector("p");
      if (message) message.textContent = S.ymapError;
      console.error("ymap:", e);
    }
  }

  // a key rejected by Google (referrer, quota) arrives after the map was built: replace it with our message
  window.gm_authFailure = () => {
    /** @type {NodeListOf<HTMLElement>} */ (document.querySelectorAll(".ymap-bar, .ymap-card")).forEach((e) => e.remove());
    routeTools?.dispose(); routeTools = null;
    frame.replaceChildren(el("p", "dim ymap-gate", S.ymapError));
    console.error("ymap: Google Maps rejected the key");
  };

  function reopen() {
    routeTools?.dispose();
    routeTools = null;
    fig.querySelectorAll(".ymap-bar, .ymap-kids, .ymap-more, .ymap-card, .ymap-epochs, .ymap-epochs-title, .ymap-trail").forEach((x) => x.remove());
    const gate = el("div", "ymap-gate");
    gate.appendChild(el("p", "dim", S.ymapLoading));
    frame.replaceChildren(gate);
    open();
  }

  const kindTabs = /** @type {NodeListOf<HTMLElement>} */ (fig.querySelectorAll("[data-ymap-kind]"));
  const setTabs = /** @type {NodeListOf<HTMLButtonElement>} */ (fig.querySelectorAll("[data-ymap-set]"));
  let selectedSet = "";
  /** @param {RouteSet} set @param {string} group */
  function countryLegend(set, group) {
    const list = fig.querySelector("[data-route-legend]"), note = fig.querySelector("[data-route-note]");
    if (!list || !note || D.mode !== "multi" || !set.signature || !set.sampleSize) return;
    const signature = group === "signature";
    const n = new Intl.NumberFormat(D.lang);
    const percent = new Intl.NumberFormat(D.lang, { maximumFractionDigits: 1 });
    D.branches = signature ? set.signature : set.branches;
    D.pages = Object.fromEntries(Object.entries(set.pages).map(([name, slug]) => [name, pageOf(slug)]));
    setTabs.forEach(b => {
      b.disabled = !(b.dataset.ymapSet === "signature" ? set.signature?.length : set.branches.length);
      b.setAttribute("aria-pressed", String(b.dataset.ymapSet === group));
    });
    const reason = !set.signature.length ? S.ymapNoSignature : !set.branches.length ? S.ymapNoCommon : "";
    note.textContent = fmt(signature ? S.ymapSignatureNote : S.ymapCommonNote, { n: n.format(set.sampleSize) }) + (reason ? " " + reason : "");
    list.replaceChildren();
    const total = set.sampleSize;
    D.branches.forEach((b, i) => {
      const li = el("li"), link = el("a", null, b.label || b.name);
      link.href = pageOf(b.slug);
      li.style.setProperty("--br", "var(--br-" + i + ")");
      const count = b.n || 0;
      const value = 100 * count / total;
      const share = value > 0 && value < 0.1 ? "<" + percent.format(0.1) : percent.format(value);
      li.append(el("i"), link, " · " + n.format(count) + " · " + share + "%");
      list.append(li);
    });
    /** @param {string} cls @param {string} label */
    const chip = (cls, label) => { const li = el("li", cls); li.append(el("i"), label); list.append(li); };
    if (D.branches.length > 1) chip("ymap-trunk-chip", S.ymapTrunk);
    if (D.outline) chip("ymap-area-chip", fmt(S.ymapOutline, { name: D.name }));
    if (D.branches.some(b => b.estimated)) chip("ymap-est-chip", S.ymapEstLegend);
  }

  /** @param {RouteSet} set @param {string|null} requested */
  function groupOf(set, requested) {
    if (!set.signature) return "";
    return (requested === "signature" && set.signature.length) || !set.branches.length ? "signature" : "common";
  }
  function readKind() {
    if (!D.kinds) return false;
    const q = routeParams(), k = q.get("line-route");
    const line = k && Object.hasOwn(D.kinds, k) ? k : defaultKind;
    const set = D.kinds[line], group = groupOf(set, q.get("set-route"));
    if (group && ((q.has("set-route") && q.get("set-route") !== group) || (k && k !== line))) {
      routeURL({ "line-route": line === defaultKind ? null : line, "set-route": group === "signature" ? group : null }, false);
    }
    const changed = D.kind !== line || selectedSet !== group;
    if (!changed && group) return false;
    useKind(line);
    selectedSet = group;
    if (group) countryLegend(set, group);
    kindTabs.forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.ymapKind === line)));
    /** @type {NodeListOf<HTMLElement>} */ (fig.querySelectorAll("[data-ymap-chips]")).forEach((u) => { u.hidden = u.dataset.ymapChips !== line; });
    return changed;
  }
  function restoreRoute() {
    const requested = hashTrail().join(",");
    if (readKind() || requested !== openedTrail) { openedTrail = requested; reopen(); }
    else routeTools?.restore();
  }
  /** @param {string} k @param {string} requested */
  function choose(k, requested) {
    const set = D.kinds?.[k];
    if (!set) return;
    const group = groupOf(set, requested);
    if (k === D.kind && group === selectedSet) return;
    routeURL({ "line-route": k === defaultKind ? null : k, "set-route": group === "signature" ? group : null,
      "pick-route": null, "time-route": null, "children-route": null }, true);
    restoreRoute();
  }
  kindTabs.forEach(b => b.addEventListener("click", () => choose(b.dataset.ymapKind || defaultKind, selectedSet)));
  setTabs.forEach(b => b.addEventListener("click", () => choose(D.kind || defaultKind, b.dataset.ymapSet || "common")));
  window.addEventListener("popstate", restoreRoute);
  window.addEventListener("hashchange", restoreRoute);
  window.addEventListener("pageshow", (e) => { if (e.persisted) restoreRoute(); });
  readKind();
  open();

  // the compare page changes its set of branches without a reload
  document.addEventListener("ymap:branches", (e) => { Object.assign(D, e.detail); reopen(); });
})();
