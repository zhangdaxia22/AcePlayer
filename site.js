(() => {
  "use strict";

  function adjacentIndex(key, current, total) {
    switch (key) {
      case "ArrowRight": return Math.min(current + 1, total - 1);
      case "ArrowLeft": return Math.max(current - 1, 0);
      case "Home": return 0;
      case "End": return total - 1;
      default: return null;
    }
  }

  const tablist = document.getElementById("results-tabs");
  const tabs = Array.from(tablist.querySelectorAll("button"));
  const unit = document.getElementById("unit");
  const panels = tabs.map((tab) => document.getElementById(tab.dataset.panel));
  tablist.setAttribute("role", "tablist");
  tabs.forEach((tab, index) => {
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panels[index].id);
    panels[index].setAttribute("role", "tabpanel");
    panels[index].setAttribute("aria-labelledby", tab.id);
    tab.addEventListener("click", () => selectTable(index));
    tab.addEventListener("keydown", (event) => {
      const next = adjacentIndex(event.key, index, tabs.length);
      if (next === null) return;
      event.preventDefault();
      selectTable(next);
      tabs[next].focus();
    });
  });

  function selectTable(index) {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
    });
    unit.textContent = panels[index].dataset.unit;
  }

  selectTable(0);
  document.documentElement.classList.add("enhanced");
})();
