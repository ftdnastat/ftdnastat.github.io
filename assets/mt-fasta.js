// @ts-check
(function () {
  "use strict";
  const root = document.getElementById("mf"), cfg = document.getElementById("mf-data");
  if (!root || !cfg || !window.MtFastaCore) return;
  const C = window.MtFastaCore, { lang, i18n } = JSON.parse(cfg.textContent || "{}");
  const text = /** @type {HTMLTextAreaElement} */ (document.getElementById("mf-text"));
  const file = /** @type {HTMLInputElement} */ (document.getElementById("mf-file"));
  const out = /** @type {HTMLElement} */ (document.getElementById("mf-out"));
  /** @param {unknown} s */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] || c);
  /** @param {string} s @param {Record<string, string | number>} o */
  const fill = (s, o) => String(s).replace(/\{(\w+)\}/g, (_, k) => (o[k] != null ? String(o[k]) : ""));
  /** @param {number} n */
  const nf = (n) => n.toLocaleString(lang === "ru" ? "ru-RU" : "en-US");
  /** @param {number} n @param {string[]} forms */
  const plural = (n, forms) => {
    if (lang !== "ru") return forms[n === 1 ? 0 : 1];
    const a = n % 10, b = n % 100;
    return forms[a === 1 && b !== 11 ? 0 : a >= 2 && a <= 4 && (b < 10 || b >= 20) ? 1 : 2];
  };
  /** @param {string} name */
  const shown = (name) => name.replace(/\^$/, "");

  /** @type {Promise<FastaData> | null} */
  let data = null;
  /** @type {ReturnType<MtCore["prepare"]>} */
  let nodes;
  let rsrs = "";
  /** @returns {Promise<FastaData>} */
  const load = () => data || (data = fetch("/data/mt-fasta.json").then((r) => (r.ok ? r.json() : Promise.reject(r.status))).then((d) => { nodes = C.prepare(d); rsrs = C.rsrsOf(nodes, d.rcrs, d.ref); return d; }).catch((e) => { data = null; throw e; }));

  // the row of the branch on its page, or of the nearest ancestor that has one
  /** @param {number} i */
  const linkOf = (i) => {
    for (let x = i; x >= 0; x = nodes[x].parent) {
      const l = nodes[x].link;
      if (!l) continue;
      const [slug, anchor] = l.split("#");
      return { href: esc("/" + lang + "/mt-clade/" + (slug ? slug + "/" : "") + (anchor ? "#b-" + encodeURIComponent(anchor) : "")), own: x === i, at: x };
    }
    return null;
  };
  /** @param {number} i */
  const branch = (i) => {
    const l = linkOf(i), name = '<b lang="en">' + esc(nodes[i].pub || shown(nodes[i].name)) + "</b>";
    return l && l.own ? '<a href="' + l.href + '">' + name + "</a>" : name;
  };
  /** @param {string[]} list */
  const mutList = (list) => '<span class="mono" lang="en">' + list.map(esc).join(" ") + "</span>";

  /** @param {MtClassification} r @param {number} i */
  const score = (r, i) => esc(fill(i18n.mfScore, { hits: nf(r.hits[i]), miss: nf(r.miss[i]) }));

  /** @param {MtList} list @param {MtPath} path */
  function explainList(list, path) {
    const e = C.evidence(path, list);
    const ref = list.onRsrs ? "RSRS" : "rCRS";
    let h = '<div class="mf-account"><p>' + esc(fill(i18n.mfReference, { ref })) + "</p>";
    /** @param {string} label @param {string[]} items */
    const line = (label, items) =>
      items.length ? "<p>" + esc(fill(label, { n: nf(items.length), ref })) + " · " + mutList(items) + "</p>" : "";
    h += line(
      i18n.mfVariants,
      list.variants.map((x) => x.token),
    );
    h += line(i18n.mfOutside, list.extraPositions);
    h += line(i18n.mfFromInput, e.entered);
    h += line(i18n.mfFromRef, e.reference);
    h += line(i18n.mfByLength, e.length);
    if (e.length.length) h += '<p class="dim">' + esc(i18n.mfByLengthLead) + '</p>';
    h += line(i18n.mfIgnoredSites, e.skipped);
    if (list.duplicates) h += "<p>" + esc(fill(i18n.mfDuplicates, { n: nf(list.duplicates) })) + "</p>";
    if (list.ignored.length)
      h +=
        "<p>" +
        esc(fill(i18n.mfInvalid, { n: nf(list.ignored.length) })) +
        " · " +
        mutList(list.ignored.slice(0, 20)) +
        "</p>";
    if (e.reference.length) h += '<p class="dim">' + esc(i18n.mfBack) + "</p>";
    return h + "</div>";
  }

  // list: a parsed mutation list, not full when only HVR1 and HVR2 are known
  /** @param {FastaData} d @param {MtAlignment} a @param {string} seqName @param {MtList} [list] */
  function render(d, a, seqName, list) {
    const hvr = list && !list.full, r = C.classify(nodes, a);
    const sure = hvr ? C.confident(nodes, r) : -1, best = sure >= 0 ? sure : r.order[0], path = C.explain(nodes, best, a);
    const missing = path.flatMap((x) => x.muts.filter((m) => m.st === -1 && m.w > 0).map((m) => m.token));
    const extra = C.extras(nodes, best, d.rcrs, d.ref, a);
    const l = linkOf(best);
    let h = '<section class="mf-best"><h2 data-a="branch">' + esc(hvr ? fill(list.extraPositions.length ? i18n.mfHvrWithExtra : i18n.mfHvrBest, { regions: list.regions.join(" " + i18n.mfAnd + " ") }) : i18n.mfBest) + (hvr ? " " : ": ") + branch(best) + "</h2>";
    h += "<p>" + score(r, best) + (list ? " · " + esc(fill(i18n.mfList, { n: nf(list.count) })) : "") + (nodes[best].n ? " · " + esc(nf(nodes[best].n) + " " + plural(nodes[best].n, i18n.formsSamples)) + " Mitotree" : "") + (seqName ? ' · <span class="dim">' + esc(fill(i18n.mfRead, { name: seqName, mm: nf(a.mismatches + a.gaps) })) + "</span>" : "") + "</p>";
    // the raw Mitotree name (keeps its "^" mark, so "X^" is never confused with a different public "X")
    const mitoName = nodes[best].name;
    const mitoNote = nodes[best].pub && nodes[best].pub !== mitoName ? esc(fill(i18n.mfMitoName, { name: mitoName })) + " · " : "";
    const yfLink = nodes[best].yf ? ' · <a href="' + esc("https://www.yfull.com/mtree/" + encodeURIComponent(nodes[best].yf) + "/") + '" rel="noopener">' + esc(i18n.mfYfull) + " ↗</a>" : "";
    h += "<p>" + mitoNote + '<a href="' + esc("https://discover.familytreedna.com/mtdna/" + encodeURIComponent(nodes[best].name) + "/story") + '" rel="noopener">' + esc(i18n.mfDiscover) + " ↗</a>" + yfLink + "</p>";
    if (l) h += '<p><a class="btn" href="' + l.href + '">' + esc(l.own ? i18n.mfPage : fill(i18n.mfPageUp, { name: shown(nodes[l.at].name) })) + " →</a></p>";
    if (list) h += explainList(list,path);
    const candidates = hvr ? fits(r, best, a) : "";
    if (hvr) h += "<p>" + esc(candidates ? i18n.mfHvrLead : i18n.mfHvrNone) + "</p>";
    h += "</section>" + candidates;
    if (missing.length) h += '<h3 data-a="missing">' + esc(i18n.mfMissing) + "</h3><p>" + mutList(missing) + "</p>";
    if (extra.length) h += '<h3 data-a="extras">' + esc(i18n.mfExtras) + "</h3><p>" + esc(i18n.mfExtrasLead) + "</p><p>" + mutList(extra) + "</p>";
    const onPath = new Set(path.map((x) => x.i)), alt = [];
    for (const i of r.order) { if (hvr || alt.length >= 5) break; if (!onPath.has(i) && !C.pathOf(nodes, i).includes(best)) alt.push(i); }
    if (alt.length) h += '<h3 data-a="alt">' + esc(i18n.mfAlt) + '</h3><ul class="plain mf-alt">' + alt.map((i) => "<li>" + branch(i) + ' <span class="dim">' + score(r, i) + "</span></li>").join("") + "</ul>";
    /** @param {MtPath[number]["muts"][number]} m */
    const mark = (m) => '<span class="mf-m ' + (m.st === 2 || m.w < 1 ? "mf-skip" : m.st > 0 ? "mf-ok" : m.st < 0 ? "mf-no" : "mf-unk") + '">' + (m.st === 2 || !m.w ? "" : m.st > 0 ? "✓" : m.st < 0 ? "✗" : "?") + esc(m.token) + "</span>";
    h += '<details class="mf-path"><summary>' + esc(i18n.mfPath) + " · " + nf(path.length) + "</summary><p class=\"dim\">" + esc(i18n.mfPathLead) + '</p><ul class="small-tree">' + path.map((x, k) => '<li style="--d:' + Math.min(k, 1) + '">' + branch(x.i) + (x.muts.length ? ' <span class="mono muts" lang="en">' + x.muts.map(mark).join(" ") + "</span>" : "") + "</li>").join("") + "</ul></details>";
    out.innerHTML = h;
  }

  // per branch: its mutations below the answer that the list cannot show
  /** @param {MtClassification} r @param {number} top @param {MtAlignment} a */
  function fits(r, top, a) {
    const best = r.score[r.order[0]], shown = /** @type {number[]} */ ([]);
    for (const i of r.order) {
      if (shown.length >= 6 || r.score[i] < best - 1) break;
      const p = C.pathOf(nodes, i);
      if (i === top || !p.includes(top) || shown.some((s) => p.includes(s))) continue;
      shown.push(i);
    }
    if (!shown.length) return "";
    /** @param {number} i */
    const below = (i) => { const p = C.pathOf(nodes, i); return p.slice(p.indexOf(top) + 1).flatMap((x) => nodes[x].muts.filter((m) => m.w > 0 && C.state(m, a) === 0).map((m) => m.token)); };
    return '<h3 data-a="fits">' + esc(i18n.mfHvrAlt) + '</h3><ul class="plain mf-alt">' + shown.map((i) => { const m = below(i); return "<li>" + branch(i) + ' <span class="dim">' + score(r, i) + "</span>" + (m.length ? ' <span class="mono muts" lang="en">' + m.slice(0, 8).map(esc).join(" ") + (m.length > 8 ? " …" : "") + "</span>" : "") + "</li>"; }).join("") + "</ul>";
  }

  // FTDNA prints mutation lists; FASTA has no digits except in GenBank-style line numbers, which parseList refuses
  /** @param {string} raw */
  const looksList = (raw) => !/^\s*>/.test(raw) && /\d/.test(raw);

  let seq = 0;
  /** @param {string} raw */
  function run(raw) {
    const my = ++seq;
    if (looksList(raw)) {
      out.innerHTML = '<p class="dim">' + esc(i18n.mfLoading) + "</p>";
      load().then((d) => {
        if (my !== seq) return;
        const list = C.parseList(raw, d.ref, rsrs);
        if (list?.conflicts.length) out.innerHTML='<p class="note">'+esc(i18n.mfConflict)+' '+mutList(list.conflicts.slice(0,20))+'</p>';
        else if (list) render(d, list.a, "", list);
        else fasta(raw, my);
      }, () => { if (my === seq) out.innerHTML = '<p class="note">' + esc(i18n.mfNoData) + "</p>"; });
      return;
    }
    fasta(raw, my);
  }

  /** @param {string} raw @param {number} my */
  function fasta(raw, my) {
    const f = C.parseFasta(raw);
    if (!f.seq) { out.innerHTML = raw.trim() ? '<p class="note">' + esc(i18n.mfNotFasta) + "</p>" : ""; return; }
    if (Math.abs(f.seq.length - 16569) > C.MAX_LEN_DIFF) { out.innerHTML = '<p class="note">' + esc(fill(i18n.mfPartial, { n: nf(f.seq.length) + " " + plural(f.seq.length, i18n.formsBases) })) + "</p>"; return; }
    out.innerHTML = '<p class="dim">' + esc(i18n.mfLoading) + "</p>";
    load().then((d) => {
      if (my !== seq) return;
      const a = C.align(d.ref, f.seq);
      if (!a) { out.innerHTML = '<p class="note">' + esc(i18n.mfNoAlign) + "</p>"; return; }
      render(d, a, f.name);
    }, () => { if (my === seq) out.innerHTML = '<p class="note">' + esc(i18n.mfNoData) + "</p>"; });
  }

  let timer = 0;
  text.addEventListener("input", () => {
    ++seq;
    clearTimeout(timer);
    if (!text.value.trim()) {
      out.replaceChildren();
      return;
    }
    timer = setTimeout(() => run(text.value), 250);
  });
  file.addEventListener("change", () => {
    const f = file.files && file.files[0];
    if (!f) return;
    const pending = ++seq;
    clearTimeout(timer);
    file.value = "";
    // a full mtDNA FASTA is about 17 KB; a picked BAM or VCF would hang the tab
    if (f.size > 2e6) {
      out.innerHTML = '<p class="note">' + esc(i18n.mfNotFasta) + "</p>";
      return;
    }
    f.text().then(
      (s) => {
        if (pending !== seq) return;
        text.value = s;
        run(s);
      },
      () => {
        if (pending !== seq) return;
        out.innerHTML = '<p class="note">' + esc(i18n.mfNotFasta) + "</p>";
      },
    );
  });
  if (text.value) run(text.value);
})();
