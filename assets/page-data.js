// @ts-check
// Requests belong to the document: consumers share both the parsed value and the in-flight work.
(() => {
  const files = new Map(), scripts = new Map();
  /** @template T @param {Map<string, Promise<T>>} cache @param {string} url @param {() => Promise<T>} load */
  function once(cache, url, load) {
    const existing = cache.get(url);
    if (existing) return existing;
    const request = load().catch(error => {
      cache.delete(url);
      throw error;
    });
    cache.set(url, request);
    return request;
  }
  window.ftdSmallSummary = (table, index, idOfRow) => {
    const title = idOfRow.slice(2);
    const [n, origins, age, parent] = table.rows[index];
    const lineage = [title];
    for (let id = parent; id >= 0; id = table.paths[id][0]) lineage.unshift(table.paths[id][1]);
    /** @type {SummaryOrigin[]} */
    const rows = origins.map(([id, count]) => [table.places[id][0], count, table.places[id][1]]);
    return { title, n, rows, age, lineage, date: table.date, source: table.source,
      kind: table.kind, slug: title.toLowerCase(), anchor: "#" + idOfRow };
  };
  const missing = new Set();
  window.ftdJson = (url, optional = false) => {
    if (optional && missing.has(url)) return Promise.resolve(null);
    return once(files, url, async () => {
      const response = await fetch(url);
      if (!response.ok) throw Object.assign(new Error(url + " " + response.status), { status: response.status });
      missing.delete(url);
      return response.json();
    }).catch(error => {
      if (!optional || error.status !== 404) throw error;
      missing.add(url);
      return null;
    });
  };
  window.ftdScript = (name, file) => {
    if (name && Reflect.get(window, name)) return Promise.resolve(Reflect.get(window, name));
    return once(scripts, file, () => new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "/assets/" + file;
      script.onload = () => resolve(name ? Reflect.get(window, name) : undefined);
      script.onerror = () => { script.remove(); reject(new Error(file)); };
      document.head.appendChild(script);
    }));
  };
})();
window.ftdShareLimits={"SHOWN_L1":16,"SHOWN_L2":20,"SMALL_K":5,"SMALL_N":100};
