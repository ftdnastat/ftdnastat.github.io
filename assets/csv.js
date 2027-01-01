// @ts-check
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("./compare-core"), require("../lib/csv-limits"));
  else Object.assign(root, { FtdnaCsv: factory(window.CompareCore, window.ftdShareLimits) });
})(globalThis, /** @param {typeof import("./compare-core")} Core @param {typeof import("../lib/csv-limits")} limits */
function (Core, limits) {
  "use strict";

  // Already-open country pages may still have the two-field object, without the row limits.
  const { SHOWN_L1 = 16, SHOWN_L2 = 20, SMALL_K, SMALL_N } = limits;
  const BOM = "\uFEFF";
  const GOAL = "csv_download";
  const FORMULA = /^(\s*[=+\-@]|[\t\r])/;

  // a share is always a string with six decimals, so 1.234 and 1.2340 never look different to a parser
  /** @param {number} x */
  const frac = (x) => (Number.isFinite(x) ? x.toFixed(6) : null);
  /** @param {number} v @param {number} n */
  const pct = (v, n) => frac(v / n);

  /** @param {unknown} v */
  function cell(v) {
    if (v == null) return "";
    if (typeof v === "number") return Number.isFinite(v) ? String(v) : "";
    let s = String(v);
    if (FORMULA.test(s)) s = "'" + s;
    return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  /** @param {{header:unknown[],rows:unknown[][]}} table */
  function build({ header, rows }) {
    return BOM + [header, ...rows].map((r) => r.map(cell).join(",")).join("\r\n") + "\r\n";
  }

  /** @param {string[]} parts */
  const fileName = (parts) => "ftdnastat-" + parts.join("-").replace(/[^A-Za-z0-9_.+-]+/g, "_") + ".csv";

  /**
   * @typedef {CompareSeries & {date?:string,tree?:{name:string,label?:string,n:number,depth:number,age?:{mean:number}|null}[],terminal?:[string,number][]}} CountryData
   * @typedef {Record<string,[string|null,number|null]>} BranchData
   * @typedef {{csvColLevel:string,csvColBranch:string,csvColLabel:string,csvColKits:string,csvColShare:string,csvColAge:string,csvColDepth:string,csvColShown:string,labels?:Record<string,string>}} CountryStrings
   */
  /** @param {{data:CountryData,branches?:BranchData,kind:Dna,present:number,S:CountryStrings}} input */
  function countryTable({ data, branches = {}, kind, present, S }) {
    const n = data.n;
    const header = [S.csvColLevel, S.csvColBranch, S.csvColLabel, S.csvColKits, S.csvColShare, S.csvColAge, S.csvColDepth, S.csvColShown];
    const loc = S.labels || {};
    /** @param {string} k @returns {[string|null,number|null]} */
    const info = (k) => { const key = String(k).replace(/\*$/, ""), b = branches[key] || [null, null]; return [loc[key] || b[0], b[1]]; };
    /** @param {number|null} mean */
    const ago = (mean) => (mean == null ? null : Math.round(present - mean));
    /** @type {unknown[][]} */
    const rows = [];
    data.l1.forEach((r, i) => rows.push(["l1", r.k, null, r.v, pct(r.v, n), null, null, i < SHOWN_L1 ? 1 : 0]));
    data.l2.forEach((r, i) => { const [label, mean] = info(r.k); rows.push(["l2", r.k, label, r.v, pct(r.v, n), ago(mean), null, i < SHOWN_L2 ? 1 : 0]); });
    // the page draws the whole stored tree
    if (kind === "y") for (const r of data.tree || []) rows.push(["tree", r.name, loc[r.name] || r.label, r.n, pct(r.n, n), r.age ? ago(r.age.mean) : null, r.depth, 1]);
    for (const [name, c] of data.terminal || []) rows.push(["terminal", name, null, c, pct(c, n), null, null, 0]);
    return { header, rows };
  }

  // the page table is the subset treeRows() (or, without the union tree, branchRows()) picks by default
  /** @param {{names:string[],datas:(CompareSeries|null)[],S:CompareTexts,union:CompareUnion|null}} input */
  function branchTable({ names, datas, S, union }) {
    const tree = Core.treeRows ? Core.treeRows(datas, union) : null;
    const shown = new Set((tree || Core.branchRows(datas)).map((r) => r.k));
    const header = [S.csvColBranch, S.csvColShown];
    names.forEach((nm) => header.push(nm + " · " + S.csvColKits, nm + " · " + S.csvColShare));
    const all = tree && Core.treeRows(datas, union, 0, Infinity);
    const rows = (all || Core.branchRows(datas, 0, Infinity)).map((r) => {
      /** @type {(string|number|null)[]} */
      const row = [r.k, shown.has(r.k) ? 1 : 0];
      r.shares.forEach((v, i) => {
        const sample = datas[i];
        row.push(v == null || !sample ? null : Math.round(v * sample.n), v == null ? null : frac(v));
      });
      return row;
    });
    return { header, rows };
  }

  /** @param {{ names: string[], matrix: (number | null)[][], title: string }} input */
  function simTable({ names, matrix, title }) {
    const header = [title + " · " + Core.INDEX_VERSION + " · 0–100", ...names];
    const rows = names.map((nm, i) => [nm, ...names.map((_, j) => (matrix[i][j] == null ? null : 100 * matrix[i][j]))]);
    return { header, rows };
  }

  // Metrika loads on the first user action; the stub exists right after that, but a click can still beat it
  /** @param {string|undefined} ymId @param {Record<string,string>} params @param {number} [tries] */
  function track(ymId, params, tries) {
    if (!ymId) return;
    const w = typeof window === "undefined" ? null : window;
    if (w && typeof w.ym === "function") { try { w.ym(Number(ymId), "reachGoal", GOAL, params); } catch (e) { /* counter blocked */ } return; }
    if (w && (tries || 0) < 12) setTimeout(() => track(ymId, params, (tries || 0) + 1), 500);
  }

  /** @param {string} name @param {string} text */
  function save(name, text) {
    const url = URL.createObjectURL(new Blob([text], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.hidden = true;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }

  // The download can happen long after the tab opened. Always name the actual snapshot.
  /** @param {{date?:string,revision?:string}} data @param {string|undefined} revision */
  function snapshotDate(data, revision) {
    if (revision && revision !== data.revision) throw new Error("Stale country data");
    if (!data.date || !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) throw new Error("Missing country snapshot date");
    return data.date;
  }

  /** @param {HTMLElement} btn */
  async function downloadCountry(btn) {
    if (!window.ftdJson) await import("/assets/page-data.js");
    const d = btn.dataset, { lang, kind, slug, revision } = d;
    if (!lang || !slug || (kind !== "y" && kind !== "mt")) throw new Error("Missing CSV metadata");
    const suffix = revision ? "?v=" + encodeURIComponent(revision) : "?csv=2";
    const [data, branches, strings] = await Promise.all([
      /** @type {Promise<CountryData>} */ (window.ftdJson("/data/" + slug + "." + kind + ".json" + suffix)),
      /** @type {Promise<Record<Dna,BranchData>>} */ (window.ftdJson("/data/branches.json" + suffix)),
      /** @type {Promise<Record<string,CountryStrings>>} */ (window.ftdJson("/data/csv-strings.json" + suffix)),
    ]);
    const date = snapshotDate(data, revision);
    const S = strings[lang];
    const { header, rows } = countryTable({ data, branches: branches[kind], kind, present: Number(d.present), S });
    save(fileName([slug, kind, date]), build({ header, rows }));
    track(d.ym, { type: "country", kind, table: "levels" });
  }

  /** @param {{header:unknown[],rows:unknown[][],name:string,ym?:string,kind:string,table:string}} spec */
  function downloadTable(spec) {
    save(spec.name, build(spec));
    track(spec.ym, { type: "compare", kind: spec.kind, table: spec.table });
  }

  return { SHOWN_L1, SHOWN_L2, SMALL_K, SMALL_N, GOAL, cell, build, fileName, countryTable, branchTable, simTable, track, snapshotDate, downloadCountry, downloadTable };
});
