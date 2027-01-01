// @ts-check
"use strict";

(() => {
  const boxes = document.querySelectorAll(".changes .tablewrap");
  if (!boxes.length) return;

  // A grid row can contain several items. Count only rows entirely below the original viewport.
  /** @param {Element} box */
  function needsScroll(box) {
    const css = getComputedStyle(box);
    const limit = parseFloat(css.maxHeight);
    if (!Number.isFinite(limit)) return false;
    const edge = box.getBoundingClientRect().top + limit - parseFloat(css.borderBottomWidth) - box.scrollTop;
    const items = box.querySelectorAll(":scope > table > tbody > tr, :scope > ul > li");
    let previous = Infinity, hidden = 0;
    for (let i = items.length - 1; i >= 0; i--) {
      const row = items[i].getBoundingClientRect();
      if (!row.height || row.top === previous) continue;
      if (row.top < edge) break;
      previous = row.top;
      if (++hidden === 4) return true;
    }
    return false;
  }

  /** @type {Set<Element>} */
  const nearby = new Set();
  let pending = false;
  function schedule() {
    if (pending || !nearby.size) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      const updates = Array.from(nearby, box => ({ box, expand: !needsScroll(box) }));
      for (const { box, expand } of updates) box.classList.toggle("show-all", expand);
    });
  }

  const resize = "ResizeObserver" in window ? new ResizeObserver(schedule) : null;
  /** @param {Element} box */
  function enter(box) {
    nearby.add(box);
    if (box.firstElementChild) resize?.observe(box.firstElementChild);
  }

  // Measuring a distant table would force layout of its content-visibility:auto section.
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) enter(target);
        else {
          nearby.delete(target);
          if (target.firstElementChild) resize?.unobserve(target.firstElementChild);
        }
      }
      schedule();
    }, { rootMargin: "300px 0px" });
    boxes.forEach(box => observer.observe(box));
  } else {
    boxes.forEach(enter);
    schedule();
  }
  window.addEventListener("resize", schedule);
})();
