// @ts-check
(function () {
  "use strict";
  const C = window.CompareCore;
  const root = document.getElementById("cmp");
  const blobEl = document.getElementById("compare-data");
  if (!C || !root || !blobEl) return;
  /** @type {CompareConfig} */
  const D = JSON.parse(blobEl.textContent);
  const S = D.i18n, lang = D.lang;
  const input = /** @type {HTMLInputElement} */ (document.getElementById("cmp-input"));
  const list = /** @type {HTMLElement} */ (document.getElementById("cmp-list"));
  const chipsEl = /** @type {HTMLElement} */ (document.getElementById("cmp-chips"));
  const out = /** @type {HTMLElement} */ (document.getElementById("cmp-out"));
  const empty = /** @type {HTMLElement} */ (document.getElementById("cmp-empty"));

  let state = C.parseHash(location.hash);
  /** @type {CompareEntry[] | null} */
  let index = null;
  /** @type {Map<string, CompareEntry>} */
  let byKey = new Map();
  /** @type {CompareEntry[]} */
  let matches = [];
  let active = -1, token = 0;
  const mapHost = document.getElementById("cmp-mds");
  /** @type {ReturnType<typeof import("./compare-mds").mount> | undefined} */
  let map;
  /** @type {Promise<void> | null} */
  let mapLoading = null;
  /** @type {CompareSelection | null} */
  let currentMapData = null;
  /** @type {(() => void) | null} */
  let refreshMatrix = null;
  const mapMode = () => {
    const mode = new URLSearchParams(location.hash.slice(1)).get("mds");
    return (mode === "y" || mode === "mt") ? mode : "all";
  };
  const cache = new Map();
  const version = D.similarity?.revision;
  const readLinks = () => {
    const n = Number(new URLSearchParams(location.hash.slice(1)).get("links"));
    return [1, 2, 3].includes(n) ? n : 2;
  };
  let linkCount = readLinks();
  let showDifferences = new URLSearchParams(location.hash.slice(1)).get("delta") === "1";
  function failed() {
    const retry = el("button", "tab", S.cmpMdsRetry);
    retry.type = "button";
    retry.onclick = () => location.reload();
    out.replaceChildren(el("p", "warn", S.cmpError), retry);
  }

  /** @param {number} n */
  const nf = (n) => Math.round(n).toLocaleString(lang === "ru" ? "ru-RU" : "en-US");
  /** @param {number} x @param {number} [d] */
  const pf = (x, d) => { const s = (100 * x).toFixed(d == null ? 1 : d); return (lang === "ru" ? s.replace(".", ",") : s) + "%"; };
  /** @param {string} s @param {Record<string,string|number>} v */
  const fmt = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => (k in v ? String(v[k]) : m));
  /** @type {Dna[]} */
  const KINDS = ["y", "mt"];
  /** @type {CompareMode} */
  let simKind = mapMode();
  /** @param {Dna} kind */
  const kindName = (kind) => S[kind === "y" ? "kindY" : "kindMt"];

  /** @template {keyof HTMLElementTagNameMap} K @param {K} tag @param {string | null} [cls] @param {string | number | null} [text] */
  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = String(text);
    return e;
  }

  /** @param {CompareKey} x */
  const keyOf = (x) => x.t + ":" + x.id;
  /** @param {CompareEntry} e */
  const nameOf = (e) => e[lang] || e.en;
  /** @param {CompareEntry|undefined} e @param {Dna} kind */
  const nOf = (e, kind) => (e ? e[kind] : 0);
  /** @param {CompareEntry|undefined} e */
  const few = (e) => !!e && Math.max(e.y || 0, e.mt || 0) < C.SMALL_N;
  /** @param {CompareEntry} e */
  const hrefOf = (e) => "/" + lang + (e.href || ((e.t === "c" ? "/c/" : "/ethnic/") + e.id + "/"));
  // numbered columns and one switchable matrix from COMPACT_FROM items
  const compact = () => state.items.length >= C.COMPACT_FROM;

  function syncHash(push = false) {
    const parts = [C.serializeHash(state.items).slice(1)];
    if (simKind !== "all") parts.push("mds=" + simKind);
    if (state.items.length >= 3 && linkCount !== 2) parts.push("links=" + linkCount);
    if (state.items.length === 2 && showDifferences) parts.push("delta=1");
    const params = parts.filter(Boolean).join("&"),
      h = params ? "#" + params : "";
    if (location.hash === h) return;
    try {
      history[push ? "pushState" : "replaceState"](null, "", location.pathname + location.search + h);
    } catch (e) {
      /* file: or sandboxed */
    }
  }

  /** @param {CompareKey[]} items */
  function setItems(items) {
    state.items = items;
    if (items.length !== 2) showDifferences = false;
    if (items.length < 3) linkCount = 2;
    syncHash(true);
    renderAll();
  }

  function showMap() {
    if (!mapHost || !currentMapData) return;
    if (map) {
      map.update(currentMapData, simKind, linkCount);
      mapHost.hidden = false;
      return;
    }
    if (mapLoading) return;
    const moduleUrl = "./compare-mds.js?v=" + C.INDEX_VERSION;
    mapLoading = /** @type {Promise<typeof import("./compare-mds")>} */ (import(moduleUrl))
      .then(({ mount }) => {
        map = mount(mapHost, {
          S,
          lang,
          dates: D.dates,
          partition: D.similarity.partition,
          changed(mode, count) {
            const modeChanged = simKind !== mode;
            simKind = mode;
            linkCount = count;
            syncHash(true);
            if (!modeChanged) return;
            refreshMatrix?.();
            showMap();
          },
        });
        showMap();
      })
      .catch(() => {
        mapLoading = null;
        if (!currentMapData) return;
        const retry = el("button", "tab", S.cmpMdsRetry);
        retry.type = "button";
        retry.onclick = () => {
          retry.disabled = true;
          showMap();
        };
        mapHost.hidden = false;
        mapHost.replaceChildren(el("p", "warn", S.cmpError), retry);
      });
  }

  /** @param {CompareEntry} entry */
  function add(entry) {
    if (state.items.some((x) => keyOf(x) === keyOf(entry))) return;
    if (window.ftdTrackSearch && input.value.trim()) window.ftdTrackSearch("compare", input.value, true, true);
    input.value = "";
    closeList();
    setItems(state.items.concat([{ t: entry.t, id: entry.id }]));
    if (window.ftdTrack) {
      window.ftdTrack("compare_pick", { entity: keyOf(entry) });
      if (state.items.length >= 2) window.ftdTrack("compare_set", { entity: state.items.map(keyOf).sort().join(" + ") });
    }
    input.focus();
  }

  // focusing the input after a removal must not pop the dropdown over the results
  let quietFocus = false;
  /** @param {number} i */
  function remove(i) {
    setItems(state.items.filter((x, j) => j !== i));
    quietFocus = true;
    input.focus();
    quietFocus = false;
  }

  function renderChips() {
    chipsEl.textContent = "";
    state.items.forEach((x, i) => {
      const e = byKey.get(keyOf(x));
      const name = e ? nameOf(e) : x.id;
      const chip = el("li", "cp-chip");
      if (compact()) chip.appendChild(el("span", "cp-num", String(i + 1)));
      chip.appendChild(el("span", null, name));
      if (few(e)) chip.appendChild(el("small", "cp-few", S.cmpFew));
      const b = el("button", "cp-x", "×");
      b.type = "button";
      b.setAttribute("aria-label", fmt(S.cmpRemove, { name }));
      b.addEventListener("click", () => remove(i));
      chip.appendChild(b);
      chipsEl.appendChild(chip);
    });
    input.placeholder = S.cmpPlaceholder;
  }

  /** @param {string} q */
  function search(q) {
    q = q.trim().toLowerCase();
    const taken = new Set(state.items.map(keyOf));
    const scored = [];
    for (const e of index || []) {
      if (taken.has(keyOf(e))) continue;
      let rank;
      if (q) {
        const names = [e.ru, e.en].map((s) => String(s || "").toLowerCase());
        if (names.some((s) => s.startsWith(q) || s.split(/[\s·(),-]+/).some((w) => w.startsWith(q)))) rank = 1;
        else if (names.some((s) => s.includes(q))) rank = 2;
        else continue;
      } else rank = 1;
      scored.push({ e, rank });
    }
    scored.sort((a, b) => a.rank - b.rank || b.e.y + b.e.mt - a.e.y - a.e.mt);
    return scored.slice(0, 12).map((x) => x.e);
  }

  function closeList() {
    list.hidden = true;
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
    active = -1;
  }

  /** @param {number} i */
  function setActive(i) {
    active = i;
    /** @type {NodeListOf<HTMLElement>} */ (list.querySelectorAll("[role=option]")).forEach((o, j) => {
      o.setAttribute("aria-selected", j === i ? "true" : "false");
      if (j === i) { input.setAttribute("aria-activedescendant", o.id); o.scrollIntoView({ block: "nearest" }); }
    });
  }

  function openList() {
    if (!index || input.disabled) return;
    matches = search(input.value);
    if (input.value.trim() && window.ftdTrackSearch) window.ftdTrackSearch("compare", input.value, matches.length > 0);
    list.textContent = "";
    if (!matches.length) {
      const li = el("li", "cp-none", S.cmpNoMatch);
      li.setAttribute("role", "presentation");
      list.appendChild(li);
    }
    matches.forEach((e, i) => {
      const li = el("li", "cp-opt");
      li.id = "cmp-opt-" + i;
      li.setAttribute("role", "option");
      li.setAttribute("aria-selected", "false");
      li.appendChild(el("span", "cp-opt-name", nameOf(e)));
      li.appendChild(el("small", "cp-opt-meta", S[e.t === "c" ? "cmpTypeC" : e.t==="r"?"cmpTypeR":"cmpTypeP"] + " · " + KINDS.map((k) => kindName(k) + " " + (nOf(e, k) ? nf(nOf(e, k)) : "—")).join(" · ") + (few(e) ? " · " + S.cmpFew : "")));
      li.addEventListener("mousedown", (ev) => { ev.preventDefault(); add(e); });
      list.appendChild(li);
    });
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
    active = -1;
  }

  input.addEventListener("input", openList);
  input.addEventListener("focus", () => { if (!quietFocus) openList(); });
  input.addEventListener("click", () => { if (list.hidden) openList(); });
  input.addEventListener("blur", closeList);
  input.addEventListener("keydown", (ev) => {
    if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
      ev.preventDefault();
      if (list.hidden) openList();
      if (!matches.length) return;
      const step = ev.key === "ArrowDown" ? 1 : -1;
      setActive(active < 0 && step < 0 ? matches.length - 1 : (active + step + matches.length) % matches.length);
    } else if (ev.key === "Enter") {
      if (!list.hidden && matches.length) { ev.preventDefault(); add(matches[active >= 0 ? active : 0]); }
    } else if (ev.key === "Escape") {
      closeList();
    }
  });

  /** @param {string} path */
  function loadSnapshot(path) {
    const url = path + "?v=" + version;
    if (!cache.has(url)) {
      const file = fetch(url)
        .then((response) => {
          if (!response.ok) throw new Error(url);
          return response.json();
        })
        .then((data) => {
          if (data.revision !== version) throw Error("Stale comparison data");
          return data;
        })
        .catch(() => {
          cache.delete(url);
          return null;
        });
      cache.set(url, file);
    }
    return cache.get(url);
  }

  /** @param {CompareEntry|undefined} e @param {Dna} kind @returns {Promise<CompareSeries|null>} */
  function load(e, kind) {
    if (!e || !nOf(e, kind)) return Promise.resolve(null);
    const dir = e.t === "c" ? "" : e.t === "r" ? "regions/" : "people/";
    return loadSnapshot("/data/" + dir + e.id + "." + kind + ".json");
  }

  // Without a matching union tree use the exclusive categories for the branch table.
  /** @param {Dna} kind @returns {Promise<CompareUnion|null>} */
  function loadUnion(kind) {
    return loadSnapshot("/data/compare-tree." + kind + ".json");
  }

  /** @param {CompareCount[]} l1 @param {number} n @param {Dna} kind */
  function stackBar(l1, n, kind) {
    const bar = el("div", "stack");
    bar.setAttribute("role", "img");
    const parts = [];
    let rest = 1;
    for (const r of l1) {
      const v = r.v / n;
      const letter = (String(r.k).match(/^[A-Z]+/) || [""])[0];
      const i = el("i", D.cls[kind][letter] || "c0");
      i.style.flex = (100 * v).toFixed(2);
      bar.appendChild(i);
      rest -= v;
      if (v >= 0.05) parts.push(r.k + " " + pf(v, 0));
    }
    if (rest > 0.002) { const i = el("i", "c0"); i.style.flex = (100 * rest).toFixed(2); bar.appendChild(i); }
    bar.setAttribute("aria-label", parts.join(", "));
    return bar;
  }

  // datas: { y, mt } loaded files of one item, each null when that line has no data
  /** @param {CompareKey} x @param {number} i @param {CompareEntry|undefined} e @param {CompareSlices} datas */
  function itemPanel(x, i, e, datas) {
    const p = el("div", "panel");
    const head = el("div", "panel-head");
    const h = el("h3", "p-title");
    if (compact()) h.appendChild(el("span", "cp-num", String(i + 1)));
    if (e) { const a = el("a", null, nameOf(e)); a.href = hrefOf(e); h.appendChild(a); } else h.appendChild(document.createTextNode(x.id));
    head.appendChild(h);
    p.appendChild(head);
    if (e) p.appendChild(el("span", "cp-badge", S[e.t === "c" ? "cmpSrcC" : e.t==="r"?"cmpSrcR":"cmpSrcP"]));
    for (const kind of KINDS) {
      const d = datas[kind];
      const row = el("div", "cp-line");
      const lab = el("div", "cp-line-lab");
      lab.appendChild(el("b", null, kindName(kind)));
      if (d) lab.appendChild(el("span", "dim mono", " n=" + nf(d.n)));
      row.appendChild(lab);
      row.appendChild(d ? stackBar(d.l1, d.n, kind) : el("p", "dim", fmt(S.cmpNoData, { kind: kindName(kind) })));
      p.appendChild(row);
    }
    return p;
  }

  /** @param {Dna} kind */
  function legend(kind) {
    const lg = el("div", "legend");
    lg.appendChild(el("b", null, kindName(kind)));
    D.macro[kind].forEach((k, i) => {
      const s = el("span");
      s.appendChild(el("i", "c" + (i + 1)));
      s.appendChild(document.createTextNode(k));
      lg.appendChild(s);
    });
    const o = el("span");
    o.appendChild(el("i", "c0"));
    o.appendChild(document.createTextNode(S.other));
    lg.appendChild(o);
    return lg;
  }

  /** @param {CompareMode} kind */
  function sources(kind) {
    const entries = state.items.map(x => byKey.get(keyOf(x))).filter(e => e !== undefined);
    return C.sourcesFor(entries, kind, D.dates);
  }

  /** @param {string} table @param {CompareMode} kind @param {()=>{header:unknown[],rows:unknown[][]}} make */
  function csvButton(table, kind, make) {
    const F = window.FtdnaCsv;
    const selection = C.serializeHash(state.items);
    const ids = state.items.map(x => x.t === "c" ? x.id : x.t + "-" + x.id);
    const idPart = ids.length > 3 ? ids.slice(0, 3).join("+") + "+" + (ids.length - 3) : ids.join("+");
    const { date } = sources(kind);
    const b = el("button", "csv-btn csv-sm", S.csvBtn);
    b.type = "button";
    b.addEventListener("click", () => {
      if (!b.isConnected || C.serializeHash(C.parseHash(location.hash).items) !== selection) return;
      try {
        const tbl = make();
        F.downloadTable({
          header: tbl.header, rows: tbl.rows, ym: D.ym, kind, table,
          name: F.fileName(["compare", idPart, table==="sim"?"sim-"+C.INDEX_VERSION:table, kind, date]),
        });
      } catch (err) {
        console.error("csv export failed", err);
        b.textContent = S.csvError;
        setTimeout(() => { b.textContent = S.csvBtn; }, 3000);
      }
    });
    return b;
  }

  /** @param {string} label @param {HTMLElement} table */
  function tableWrap(label, table) {
    const w = el("div", "tablewrap");
    w.tabIndex = 0;
    w.setAttribute("role", "region");
    w.setAttribute("aria-label", label);
    w.appendChild(table);
    return w;
  }

  /** @param {string} title @param {string|null} [lead] */
  function section(title, lead) {
    const s = el("section");
    const h = el("div", "sec-head");
    h.appendChild(el("h2", null, title));
    if (lead) h.appendChild(el("p", null, lead));
    s.appendChild(h);
    return s;
  }

  /** @param {CompareMode} k */
  const lineName = (k) => (k === "y" ? S.cmpSimY : k === "mt" ? S.cmpSimMt : S.cmpSimAll);
  /** @param {CompareMode|null} line */
  const only = (line) => (line === "y" ? S.cmpOnlyY : line === "mt" ? S.cmpOnlyMt : "");
  /** @param {number|null} v */
  const simClass = (v) => (v == null ? "" : " sim" + Math.max(0, Math.min(5, Math.floor(Math.round(1000 * v) / 100) - 4)));

  /** @param {string[]} names @param {CompareSelection["matrices"]} matrices @param {CompareMode} mode */
  function saveScores(names, matrices, mode) {
    const source = sources(mode);
    const title = [S.cmpSimTitle, lineName(mode), D.similarity.partition, ...source.labels].join(" · ");
    const labels = names.map((name, i) => {
      const tag = mode === "all" ? only(C.sharedLine(matrices, i, i)) : "";
      const origin = source.mixed ? (state.items[i].t === "c" ? "FTDNA" : "YFull") : "";
      return [name, origin, tag].filter(Boolean).join(" · ");
    });
    return csvButton("sim", mode, () => window.FtdnaCsv.simTable({ names: labels, matrix: matrices[mode], title }));
  }

  /** @param {string[]} names @param {CompareSelection["matrices"]} matrices @param {CompareMode} kind @param {boolean} wide */
  function simMatrix(names, matrices, kind, wide) {
    const title = lineName(kind),
      m = matrices[kind];
    const box = el("div", "cp-sim-box");
    box.dataset.line = kind;
    if (!wide) box.appendChild(el("h3", null, title));
    const t = el("table", "list cp-tbl cp-sim" + (wide ? " cp-sim-wide" : ""));
    t.appendChild(el("caption", "sr-only", title));
    const hr = el("tr");
    hr.appendChild(el("th")).appendChild(el("span", "sr-only", title));
    names.forEach((name, i) => {
      const th = el("th", "num", String(i + 1));
      th.scope = "col";
      th.title = name;
      th.setAttribute("aria-label", name);
      hr.appendChild(th);
    });
    t.appendChild(el("thead")).appendChild(hr);
    const tb = el("tbody");
    names.forEach((name, i) => {
      const tr = el("tr"),
        th = el("th", null, i + 1 + " · " + name);
      th.scope = "row";
      tr.appendChild(th);
      names.forEach((other, j) => {
        const value = m[i][j],
          label = i === j ? "—" : C.points(lang, value);
        const td = el("td", i === j ? "num dim" : "num" + simClass(value), label);
        if (i !== j) {
          const note = value == null ? S.cmpNone : kind === "all" ? only(C.sharedLine(matrices, i, j)) : "";
          if (note && value != null) td.appendChild(el("small", "cp-only", note));
          td.title = [name, other, title, label, note].filter(Boolean).join(" · ");
          td.setAttribute("aria-label", td.title);
        }
        tr.appendChild(td);
      });
      tb.appendChild(tr);
    });
    t.appendChild(tb);
    box.appendChild(tableWrap(title, t));
    if (window.FtdnaCsv) box.appendChild(saveScores(names, matrices, kind));
    return box;
  }

  /** @param {string[]} names @param {CompareSlices[]} datas @param {CompareMode} kind @param {number} score */
  function differencePanel(names, datas, kind, score) {
    const panel = el("details", "cp-delta");
    panel.open = showDifferences;
    panel.appendChild(el("summary", null, S.cmpExplain));
    panel.addEventListener("toggle", () => {
      if (!panel.isConnected || panel.open === showDifferences) return;
      showDifferences = panel.open;
      syncHash(true);
    });
    const rows = C.differences(kind, datas);
    const top = rows.slice(0, 5),
      rest = rows.slice(5).reduce((sum, r) => sum + r.loss, 0);
    const total = 100 * (1 - score);
    if (Math.abs(top.reduce((s, r) => s + r.loss, rest) - total) > 1e-8) throw Error("JSD contribution mismatch");
    const number = (/** @type {number} */ n, digits = 2) => n.toFixed(digits).replace(".", lang === "ru" ? "," : ".");
    panel.appendChild(el("p", "dim", S.cmpExplainLead));
    const table = el("table", "list cp-breakdown");
    const head = el("tr");
    for (const text of [S.cmpColBranch, ...names, S.cmpPp, S.cmpLoss]) {
      const cell = el("th", null, text);
      cell.scope = "col";
      head.appendChild(cell);
    }
    table.appendChild(el("thead")).appendChild(head);
    const body = el("tbody");
    for (const r of top) {
      const row = el("tr");
      row.appendChild(el("th", null, kindName(r.line) + " · " + r.k));
      for (const [label, value] of [
        [names[0], pf(r.p, 2)],
        [names[1], pf(r.q, 2)],
        [S.cmpPp, number(100 * (r.p - r.q))],
        [S.cmpLoss, number(r.loss, 3)],
      ]) {
        const cell = el("td", "num", value);
        cell.dataset.l = label;
        row.appendChild(cell);
      }
      body.appendChild(row);
    }
    table.appendChild(body);
    const foot = el("tfoot");
    for (const [label, value] of /** @type {[string,number][]} */ ([
      [S.cmpRest, rest],
      [S.cmpTotalLoss, total],
    ])) {
      const row = el("tr");
      const th = el("th", null, label);
      th.colSpan = 4;
      row.appendChild(th);
      const cell = el("td", "num", number(value, 3));
      cell.dataset.l = S.cmpLoss;
      row.appendChild(cell);
      foot.appendChild(row);
    }
    table.appendChild(foot);
    panel.appendChild(tableWrap(S.cmpExplain, table));
    return panel;
  }

  /** @param {string[]} names @param {CompareSelection["matrices"]} matrices @param {CompareSlices[]} datas */
  function simSection(names, matrices, datas) {
    const pair = names.length === 2,
      available = pair ? C.sharedLine(matrices, 0, 1) : "all";
    const sectionNode = section(S.cmpSimTitle);
    const heading = sectionNode.querySelector("h2");
    const lead = el("p", "dim", S.cmpSimLead + " ");
    const how = el("a", null, S.cmpHow);
    how.href = "/" + lang + "/about/how/#comparison";
    lead.appendChild(how);
    sectionNode.appendChild(lead);
    if (!available) {
      sectionNode.appendChild(el("p", "cp-no-data", S.cmpNone));
      return sectionNode;
    }
    const field = el("div", "cp-scores");
    sectionNode.appendChild(field);
    const show = () => {
      const active = available !== "all" ? available : simKind;
      const label = pair && available !== "all" ? only(available) : lineName(active);
      if (heading) heading.textContent = S.cmpSimTitle + " · " + label;
      const fragment = document.createDocumentFragment();
      if (pair) {
        const line = el("div", "cp-sim-pair");
        const modes = /** @type {CompareMode[]} */ (available === "all" ? ["y", "mt", "all"] : [available]);
        for (const k of modes) {
          const title = available === "all" ? lineName(k) : only(available);
          const btn = el("button", "cp-score");
          btn.type = "button";
          btn.dataset.line = k;
          btn.setAttribute("aria-pressed", String(k === active));
          btn.appendChild(el("span", null, title));
          btn.appendChild(el("strong", "mono", C.points(lang, matrices[k][0][1])));
          btn.title = S.cmpSimTip;
          btn.onclick = () => {
            if (k !== simKind) {
              simKind = k;
              syncHash(true);
              show();
              field.querySelector('button[aria-pressed="true"]')?.closest("button")?.focus({ preventScroll: true });
            }
          };
          line.appendChild(btn);
        }
        fragment.appendChild(line);
        const value = matrices[active][0][1];
        if (value != null) fragment.appendChild(differencePanel(names, datas, active, value));
        if (window.FtdnaCsv) fragment.appendChild(saveScores(names, matrices, active));
      } else if (compact()) {
        const tabs = el("div", "tabs cp-sim-tabs");
        tabs.setAttribute("role", "group");
        tabs.setAttribute("aria-label", S.cmpSimTitle);
        for (const k of /** @type {const} */ (["y", "mt", "all"])) {
          const b = el("button", "tab", lineName(k));
          b.type = "button";
          b.dataset.v = k;
          b.setAttribute("aria-pressed", String(k === simKind));
          b.onclick = () => {
            if (k !== simKind) {
              simKind = k;
              syncHash(true);
              showMap();
              show();
            }
          };
          tabs.appendChild(b);
        }
        fragment.append(tabs, simMatrix(names, matrices, simKind, true));
      } else {
        const grid = el("div", "cp-sim-grid");
        for (const k of /** @type {const} */ (["y", "mt", "all"])) {
          const box = simMatrix(names, matrices, k, false);
          box.classList.toggle("cp-line-focus", k === active);
          grid.appendChild(box);
        }
        fragment.appendChild(grid);
      }
      field.replaceChildren(fragment);
    };
    refreshMatrix = show;
    show();
    return sectionNode;
  }

  /** @param {string[]} names @param {(CompareSeries|null)[]} datas @param {Dna} kind @param {boolean} withLead @param {CompareUnion|null} union */
  function branchSection(names, datas, kind, withLead, union) {
    const tree = C.treeRows(datas, union);
    /** @type {CompareRow[]} */
    const rows = tree || C.branchRows(datas);
    const s = section(S.cmpBranchesTitle + " · " + kindName(kind), withLead ? (tree ? fmt(S.cmpTreeLead, { p: Math.round(100 * C.MIN_SHARE) }) : fmt(S.cmpBranchesLead, { p: Math.round(100 * C.MIN_SHARE), n: C.TOP_ROWS })) : null);
    if (!rows.length) return s;
    const t = el("table", "list cp-tbl cp-branches" + (compact() ? " cp-compact" : ""));
    t.appendChild(el("caption", "sr-only", S.cmpBranchesTitle + " · " + kindName(kind)));
    const hr = el("tr");
    const h0 = el("th", null, S.cmpColBranch);
    h0.scope = "col";
    hr.appendChild(h0);
    names.forEach((n, i) => {
      const th = el("th", "num");
      th.scope = "col";
      if (compact()) {
        th.appendChild(el("span", "cp-h-name", n));
        th.appendChild(el("span", "cp-h-num", String(i + 1))).setAttribute("aria-hidden", "true");
        th.title = n;
      } else th.textContent = n;
      hr.appendChild(th);
    });
    t.appendChild(el("thead")).appendChild(hr);
    const tb = el("tbody");
    for (const r of rows) {
      const tr = el("tr");
      const slug = D.clades && D.clades[kind][r.k];
      const cell = el("td", "name" + (tree ? " cp-d" : ""));
      if (tree) cell.style.setProperty("--d", String(Math.min(r.depth ?? 0, 8)));
      const label = tree ? r.shown || r.k : r.k;
      if (slug) { const link = el("a", null, label); link.href = "/" + lang + (kind === "y" ? "/clade/" : "/mt-clade/") + slug + "/"; cell.appendChild(link); } else cell.textContent = label;
      if (tree && r.shown && r.shown !== r.k) { const sm = cell.appendChild(el("small", "dim", " " + r.k)); sm.lang = "en"; }
      tr.appendChild(cell);
      r.shares.forEach((v) => {
        const td = el("td", "num" + (v != null && v === r.max ? " top" : ""), v == null ? "—" : pf(v));
        if (v != null && v > 0) td.classList.add("share-" + Math.ceil(8 * Math.sqrt(Math.min(1, v))));
        tr.appendChild(td);
      });
      tb.appendChild(tr);
    }
    t.appendChild(tb);
    s.appendChild(tableWrap(S.cmpBranchesTitle + " · " + kindName(kind), t));
    if (window.FtdnaCsv) s.appendChild(csvButton("branches", kind, () => window.FtdnaCsv.branchTable({ names, datas, S, union })));
    return s;
  }

  async function renderAll() {
    const my = ++token;
    refreshMatrix = null;
    currentMapData = null;
    if (mapHost) mapHost.hidden = true;
    map?.clear();
    renderChips();
    document.documentElement.classList.toggle("cmp-has", state.items.length > 0);
    empty.hidden = state.items.length > 0;
    // An old matrix or download button must not outlive the selection in the address bar.
    out.replaceChildren();
    if (!state.items.length) return;
    const entries = state.items.map((x) => byKey.get(keyOf(x)));
    const [loaded, unions] = await Promise.all([Promise.all(entries.map((e) => Promise.all(KINDS.map((k) => load(e, k))))), Promise.all(KINDS.map(loadUnion))]);
    if (my !== token) return;
    const datas = loaded.map(([y, mt]) => ({ y, mt }));
    if (entries.some((e, i) => KINDS.some(k => nOf(e, k) !== (datas[i][k]?.n || 0)))) {
      failed();
      return;
    }
    const cols = el("div", "cp-cols");
    state.items.forEach((x, i) => cols.appendChild(itemPanel(x, i, entries[i], datas[i])));
    const letters = section(S.cmpLettersTitle);
    letters.appendChild(cols);
    KINDS.forEach((k) => letters.appendChild(legend(k)));
    out.appendChild(letters);
    const names = entries.map((e, i) => (e ? nameOf(e) : state.items[i].id));
    /** @param {Dna} k */
    const usable = (k) => datas.filter((d) => d[k]).length;
    if (state.items.length >= 2) {
      const y = C.similarityMatrix(datas.map(d => d.y)), mt = C.similarityMatrix(datas.map(d => d.mt));
      const matrices = { y, mt, all: C.combineMatrices(y, mt) };
      if (state.items.length >= 3) {
        currentMapData = { names, ids: state.items.map(keyOf), matrices };
        showMap();
      }
      const scores=simSection(names,matrices,datas);
      if(names.length===2)out.prepend(scores);else out.appendChild(scores);
    }
    let lead = true;
    KINDS.forEach((k, ki) => { if (usable(k)) { out.appendChild(branchSection(names, datas.map((d) => d[k]), k, lead, unions[ki])); lead = false; } });
    /** @type {string[]} */
    const small = [];
    datas.forEach((d, i) => KINDS.forEach((k) => { if (d[k] && d[k].n < C.SMALL_N) small.push(names[i] + " (" + kindName(k) + ")"); }));
    if (small.length) out.appendChild(el("p", "warn", fmt(S.cmpSmall, { n: C.SMALL_N, names: small.join(", ") })));
    if (sources("all").mixed) out.appendChild(el("p", "note", S.cmpMixed));
  }

  function sanitize() {
    if (!index) return;
    const known = state.items.filter((x) => byKey.has(keyOf(x)));
    if (known.length !== state.items.length) { state.items = known; syncHash(); }
  }

  window.addEventListener("hashchange", () => {
    state = C.parseHash(location.hash);
    simKind = mapMode();
    linkCount = readLinks();
    showDifferences = new URLSearchParams(location.hash.slice(1)).get("delta") === "1";
    sanitize();
    renderAll();
  });

  const copy = document.getElementById("cmp-copy");
  if (copy)
    copy.onclick = async () => {
      const href = location.href;
      try {
        if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(href);
        else {
          const t = el("textarea");
          t.value = href;
          t.style.cssText = "position:fixed;left:0;top:0;opacity:0";
          document.body.appendChild(t);
          t.select();
          t.setSelectionRange(0, href.length);
          const ok = document.execCommand("copy");
          t.remove();
          if (!ok) throw Error("copy");
        }
        copy.textContent = S.mapCopied;
        window.setTimeout(() => (copy.textContent = S.mapCopy), 2000);
      } catch {
        window.prompt(S.mapCopy, href);
      }
    };
  fetch("/data/compare-index.json?v=" + version)
    .then((r) => r.json())
    .then((/** @type {CompareEntry[]} */ rows) => {
      if (!version || D.similarity.version !== C.INDEX_VERSION || rows.some((e) => e.revision !== version)) {
        failed();
        return;
      }
      index = rows;
      byKey = new Map(rows.map((e) => [keyOf(e), e]));
      sanitize();
      syncHash();
      renderAll();
    })
    .catch(failed);
})();
