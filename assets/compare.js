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
  const hrefOf = (e) => "/" + lang + (e.t === "c" ? "/c/" : "/ethnic/") + e.id + "/";
  // numbered columns and one switchable matrix from COMPACT_FROM items
  const compact = () => state.items.length >= C.COMPACT_FROM;

  function syncHash() {
    const parts = [C.serializeHash(state.items).slice(1)];
    if (simKind !== "all") parts.push("mds=" + simKind);
    const params = parts.filter(Boolean).join("&"), h = params ? "#" + params : "";
    try { history.replaceState(null, "", location.pathname + location.search + h); } catch (e) { /* file: or sandboxed */ }
  }

  /** @param {CompareKey[]} items */
  function setItems(items) {
    state.items = items;
    syncHash();
    renderAll();
  }

  function showMap() {
    if (!mapHost || !currentMapData) return;
    if (map) {
      map.update(currentMapData, simKind);
      mapHost.hidden = false;
      return;
    }
    if (mapLoading) return;
    mapLoading = import("./compare-mds.js").then(({ mount }) => {
      map = mount(mapHost, { S, lang, dates: D.dates, changed(mode) {
        simKind = mode;
        syncHash();
        refreshMatrix?.();
        showMap();
      } });
      showMap();
    }).catch(() => {
      mapLoading = null;
      if (!currentMapData) return;
      const retry = el("button", "tab", S.cmpMdsRetry);
      retry.type = "button";
      retry.onclick = () => { retry.disabled = true; showMap(); };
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
      li.appendChild(el("small", "cp-opt-meta", S[e.t === "c" ? "cmpTypeC" : "cmpTypeP"] + " · " + KINDS.map((k) => kindName(k) + " " + (nOf(e, k) ? nf(nOf(e, k)) : "—")).join(" · ") + (few(e) ? " · " + S.cmpFew : "")));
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

  /** @param {CompareEntry|undefined} e @param {Dna} kind @returns {Promise<CompareSeries|null>} */
  function load(e, kind) {
    if (!e || !nOf(e, kind)) return Promise.resolve(null);
    const url = "/data/" + (e.t === "c" ? "" : "people/") + e.id + "." + kind + ".json";
    if (!cache.has(url)) cache.set(url, fetch(url).then((r) => { if (!r.ok) throw new Error(url); return r.json(); }).catch(() => { cache.delete(url); return null; }));
    return cache.get(url);
  }

  // the union tree of all page trees, one file per kind; without it the branches fall back to the flat buckets
  /** @param {Dna} kind @returns {Promise<CompareUnion|null>} */
  function loadUnion(kind) {
    const url = "/data/compare-tree." + kind + ".json";
    if (!cache.has(url)) cache.set(url, fetch(url).then((r) => { if (!r.ok) throw new Error(url); return r.json(); }).catch(() => { cache.delete(url); return null; }));
    return cache.get(url);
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
    if (e) p.appendChild(el("span", "cp-badge", S[e.t === "c" ? "cmpSrcC" : "cmpSrcP"]));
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

  // the file name is fixed when the button is drawn, so a stale button stays consistent with its table
  /** @param {string} table @param {string} kind @param {()=>{header:unknown[],rows:unknown[][]}} make */
  function csvButton(table, kind, make) {
    const F = window.FtdnaCsv;
    const ids = state.items.map((x) => x.id);
    const idPart = ids.length > 3 ? ids.slice(0, 3).join("+") + "+" + (ids.length - 3) : ids.join("+");
    const dy = D.dates.y, dm = D.dates.mt;
    const date = kind === "y" ? dy : kind === "mt" ? dm : dy > dm ? dy : dm;
    const b = el("button", "csv-btn csv-sm", S.csvBtn);
    b.type = "button";
    b.addEventListener("click", () => {
      try {
        const tbl = make();
        F.downloadTable({
          header: tbl.header, rows: tbl.rows, ym: D.ym, kind, table,
          name: F.fileName(["compare", idPart, table, kind, date]),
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

  // 0–49% plain, then a darker step every 10 points
  // bucket on the shown (rounded) percent, so "50%" never sits in the plain bucket
  /** @param {number|null} v */
  const simClass = (v) => (v == null ? "" : " sim" + Math.max(0, Math.min(5, Math.floor(Math.round(100 * v) / 10) - 4)));

  /** @param {"span"|"td"} tag @param {number|null} v */
  const simCell = (tag, v) => el(tag, "num" + simClass(v), v == null ? "—" : pf(v, 0));

  /** @param {string} title @param {string[]} names @param {CompareMatrix} m @param {boolean} wide @param {CompareMode} kind */
  function simMatrix(title, names, m, wide, kind) {
    const box = el("div", "cp-sim-box");
    if (!wide) box.appendChild(el("h3", null, title));
    const t = el("table", "list cp-tbl cp-sim" + (wide ? " cp-sim-wide" : ""));
    t.appendChild(el("caption", "sr-only", title));
    const hr = el("tr");
    hr.appendChild(el("th")).appendChild(el("span", "sr-only", title));
    names.forEach((n, i) => { const th = el("th", "num", String(i + 1)); th.scope = "col"; th.title = n; th.setAttribute("aria-label", n); hr.appendChild(th); });
    t.appendChild(el("thead")).appendChild(hr);
    const tb = el("tbody");
    names.forEach((n, i) => {
      const tr = el("tr");
      const th = el("th", null, i + 1 + " · " + n);
      th.scope = "row";
      tr.appendChild(th);
      names.forEach((x, j) => tr.appendChild(i === j ? el("td", "num dim", "—") : simCell("td", m[i][j])));
      tb.appendChild(tr);
    });
    t.appendChild(tb);
    box.appendChild(tableWrap(title, t));
    if (window.FtdnaCsv) box.appendChild(csvButton("sim", kind, () => window.FtdnaCsv.simTable({ names, matrix: m, title })));
    return box;
  }

  /** @param {string[]} names @param {CompareSelection["matrices"]} matrices */
  function simSection(names, { y: my, mt: mmt, all }) {
    const s = section(S.cmpSimTitle, S.cmpSimLead);
    if (names.length === 2) {
      const p = el("p", "cp-sim-pair");
      p.appendChild(document.createTextNode(fmt(S.cmpSimSentence, { a: names[0], b: names[1] }) + " "));
      /** @type {[string, CompareMatrix][]} */ ([[S.cmpSimY, my], [S.cmpSimMt, mmt], [S.cmpSimAll, all]]).forEach(([label, m], i) => {
        if (i) p.appendChild(document.createTextNode(" · "));
        p.appendChild(document.createTextNode(label[0].toLowerCase() + label.slice(1) + " "));
        p.appendChild(simCell("span", m[0][1]));
      });
      s.appendChild(p);
      return s;
    }
    if (compact()) {
      /** @type {Record<CompareMode, [string, CompareMatrix]>} */
      const ms = { y: [S.cmpSimY, my], mt: [S.cmpSimMt, mmt], all: [S.cmpSimAll, all] };
      const tabs = el("div", "tabs cp-sim-tabs");
      tabs.setAttribute("role", "group");
      tabs.setAttribute("aria-label", S.cmpSimTitle);
      const slot = el("div");
      slot.setAttribute("aria-live", "polite");
      const show = () => {
        /** @type {NodeListOf<HTMLElement>} */ (tabs.querySelectorAll(".tab")).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === simKind)));
        slot.textContent = "";
        slot.appendChild(simMatrix(ms[simKind][0], names, ms[simKind][1], true, simKind));
      };
      /** @type {CompareMode[]} */ (Object.keys(ms)).forEach((k) => {
        const b = el("button", "tab", ms[k][0]);
        b.type = "button";
        b.dataset.v = k;
        b.addEventListener("click", () => { simKind = k; syncHash(); showMap(); show(); });
        tabs.appendChild(b);
      });
      refreshMatrix = show;
      show();
      s.appendChild(tabs);
      s.appendChild(slot);
      return s;
    }
    const grid = el("div", "cp-sim-grid");
    grid.appendChild(simMatrix(S.cmpSimY, names, my, false, "y"));
    grid.appendChild(simMatrix(S.cmpSimMt, names, mmt, false, "mt"));
    grid.appendChild(simMatrix(S.cmpSimAll, names, all, false, "all"));
    s.appendChild(grid);
    return s;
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
    if (!state.items.length) { out.textContent = ""; return; }
    const entries = state.items.map((x) => byKey.get(keyOf(x)));
    const [loaded, unions] = await Promise.all([Promise.all(entries.map((e) => Promise.all(KINDS.map((k) => load(e, k))))), Promise.all(KINDS.map(loadUnion))]);
    if (my !== token) return;
    const datas = loaded.map(([y, mt]) => ({ y, mt }));
    out.textContent = "";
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
      if (usable("y") >= 2 || usable("mt") >= 2) out.appendChild(simSection(names, matrices));
    }
    let lead = true;
    KINDS.forEach((k, ki) => { if (usable(k)) { out.appendChild(branchSection(names, datas.map((d) => d[k]), k, lead, unions[ki])); lead = false; } });
    /** @type {string[]} */
    const small = [];
    datas.forEach((d, i) => KINDS.forEach((k) => { if (d[k] && d[k].n < C.SMALL_N) small.push(names[i] + " (" + kindName(k) + ")"); }));
    if (small.length) out.appendChild(el("p", "warn", fmt(S.cmpSmall, { n: C.SMALL_N, names: small.join(", ") })));
    const types = new Set(entries.flatMap((e, i) => e && (datas[i].y || datas[i].mt) ? [e.t] : []));
    if (types.size > 1) out.appendChild(el("p", "note", S.cmpMixed));
  }

  function sanitize() {
    if (!index) return;
    const known = state.items.filter((x) => byKey.has(keyOf(x)));
    if (known.length !== state.items.length) { state.items = known; syncHash(); }
  }

  window.addEventListener("hashchange", () => {
    const next = C.parseHash(location.hash);
    state = next;
    simKind = mapMode();
    sanitize();
    renderAll();
  });

  fetch("/data/compare-index.json").then((r) => r.json()).then((/** @type {CompareEntry[]} */ rows) => {
    index = rows;
    byKey = new Map(rows.map((e) => [keyOf(e), e]));
    sanitize();
    syncHash();
    renderAll();
  }).catch(() => { out.textContent = ""; out.appendChild(el("p", "warn", S.cmpError)); });
})();
