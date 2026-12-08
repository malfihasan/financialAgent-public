(() => {
  const views = ["budget", "transactions", "net-worth"];
  const themeButton = document.querySelector(".theme");
  const savedTheme = localStorage.getItem("finagent-theme");
  const isDark = savedTheme === "dark" ||
    (!savedTheme && matchMedia("(prefers-color-scheme: dark)").matches);

  function setTheme(dark) {
    document.documentElement.classList.toggle("dark", dark);
    themeButton.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  }

  setTheme(isDark);
  themeButton.addEventListener("click", () => {
    const dark = !document.documentElement.classList.contains("dark");
    setTheme(dark);
    localStorage.setItem("finagent-theme", dark ? "dark" : "light");
  });

  function showView() {
    const requested = location.hash.slice(1);
    const current = views.includes(requested) ? requested : "budget";
    for (const id of views) {
      document.getElementById(id).hidden = id !== current;
      const link = document.querySelector(`[data-view="${id}"]`);
      if (id === current) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", showView);
  showView();

  const search = document.getElementById("transaction-search");
  const rows = [...document.querySelectorAll("#transaction-table tbody tr")];
  search.addEventListener("input", () => {
    const query = search.value.trim().toLocaleLowerCase();
    let matches = 0;
    for (const row of rows) {
      const matched = row.textContent.toLocaleLowerCase().includes(query);
      row.hidden = !matched;
      if (matched) matches += 1;
    }
    document.getElementById("no-transactions").hidden = matches !== 0;
  });
})();
