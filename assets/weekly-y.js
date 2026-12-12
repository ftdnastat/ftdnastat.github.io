(() => {
  const section = document.getElementById("weekly-y");
  if (!section) return;
  const filter = section.querySelector("[data-weekly-filter]"), select = filter.querySelector("select");
  const rows = section.querySelector("tbody").rows;
  const format = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 1 });
  function render() {
    const values = JSON.parse(select.selectedOptions[0].dataset.series);
    values.forEach((value, i) => {
      const cells = rows[i].cells;
      cells[2].textContent = value ? format.format(value[0]) : "—";
      cells[3].textContent = value ? (value[1] > 0 ? "+" : value[1] < 0 ? "−" : "") + format.format(Math.abs(value[1])) : "—";
      cells[4].textContent = value && value[1] > 0 ? format.format(100 * value[0] / value[1]) : "—";
    });
  }
  select.addEventListener("change", render);
  render();
  filter.hidden = false;
})();
