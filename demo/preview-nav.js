(() => {
  const root = document.getElementById("root");
  const views = [
    { id: "budget", label: "Budget", paths: ["M20 8V5a2 2 0 0 0-2-2H5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h13a2 2 0 0 0 2-2v-3", "M2 7h16a2 2 0 0 1 2 2v1", "M16 10h6v6h-6a3 3 0 0 1 0-6Z"] },
    { id: "transactions", label: "Transactions", paths: ["M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z", "M8 7h8", "M8 11h8", "M8 15h5"] },
    { id: "net-worth", label: "Net worth", paths: ["M3 10h18", "M5 10v7", "M9 10v7", "M15 10v7", "M19 10v7", "M3 21h18", "M2 17h20", "M12 2 2 7v3h20V7L12 2Z"] },
  ];
  const navs = new WeakSet();
  let initialViewSelected = false;
  let previewMain;
  let loadPromise;
  let loadFailed = false;
  let loaded = false;
  let displayedView;

  function selectedView() {
    const hash = location.hash.slice(1);
    return views.find((view) => view.id === hash);
  }

  function makeLink(view) {
    const link = document.createElement("a");
    link.dataset.previewLink = view.id;
    link.href = `#${view.id}`;
    link.className = "relative flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground";
    const content = document.createElement("span");
    content.className = "z-10";
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    for (const [name, value] of Object.entries({
      width: "15", height: "15", viewBox: "0 0 24 24", fill: "none",
      stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round",
      "stroke-linejoin": "round", "aria-hidden": "true",
    })) svg.setAttribute(name, value);
    for (const path of view.paths) {
      const element = document.createElementNS("http://www.w3.org/2000/svg", "path");
      element.setAttribute("d", path);
      svg.append(element);
    }
    content.append(svg, document.createTextNode(view.label));
    link.append(content);
    return link;
  }

  function clearPreviewRoute(nextView) {
    if (!selectedView()) return;
    const url = new URL(location.href);
    url.hash = "";
    if (nextView !== "monthly") url.searchParams.delete("view");
    history.pushState(null, "", `${url.pathname}${url.search}`);
    syncRoute();
  }

  function addSearch(main) {
    const search = main.querySelector("#transaction-search");
    const rows = [...main.querySelectorAll("#transaction-table tbody tr")];
    const empty = main.querySelector("#no-transactions");
    if (!search || !rows.length || !empty) throw new Error("Sample transaction data is incomplete.");
    function filterRows() {
      const query = search.value.trim().toLocaleLowerCase();
      let matches = 0;
      for (const row of rows) {
        const matched = row.textContent.toLocaleLowerCase().includes(query);
        row.hidden = !matched;
        if (matched) matches += 1;
      }
      empty.hidden = matches !== 0;
    }
    search.addEventListener("input", filterRows);
    search.addEventListener("change", filterRows);
  }

  function loadPreview() {
    if (loadPromise || loaded || loadFailed) return;
    previewMain.textContent = "Loading sample preview…";
    loadPromise = fetch("./preview.html")
      .then((response) => {
        if (!response.ok) throw new Error(`Sample preview request failed (${response.status}).`);
        return response.text();
      })
      .then((html) => {
        const source = new DOMParser().parseFromString(html, "text/html");
        const sections = views.map(({ id }) => source.getElementById(id));
        if (sections.some((section) => !section)) throw new Error("Sample preview sections are missing.");
        const notice = document.createElement("p");
        notice.className = "sample-notice";
        notice.textContent = "These illustrative figures are separate from the Overview and Monthly sample data.";
        previewMain.replaceChildren(...sections.map((section) => document.importNode(section, true)), notice);
        addSearch(previewMain);
        loaded = true;
        syncRoute();
      })
      .catch((error) => {
        console.error("Could not load the sample preview:", error);
        loadFailed = true;
        const message = document.createElement("p");
        message.setAttribute("role", "alert");
        message.textContent = "Could not load the sample preview. Please try again.";
        const retry = document.createElement("button");
        retry.type = "button";
        retry.textContent = "Retry";
        retry.addEventListener("click", () => {
          loadFailed = false;
          loadPreview();
        });
        previewMain.replaceChildren(message, retry);
      })
      .finally(() => { loadPromise = null; });
  }

  function syncRoute() {
    const main = root.querySelector("main:not(.sample-preview)");
    const nav = root.querySelector('nav[aria-label="Primary"]');
    if (!main || !nav) return;
    const view = selectedView();
    main.hidden = Boolean(view);
    root.toggleAttribute("data-static-view", Boolean(view));
    for (const button of nav.querySelectorAll("button[data-id]")) {
      button.setAttribute("aria-selected", String(!view && button.dataset.checked === "true"));
    }
    for (const link of nav.querySelectorAll("[data-preview-link]")) {
      if (link.dataset.previewLink === view?.id) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }

    if (!view) {
      if (previewMain) previewMain.hidden = true;
      displayedView = undefined;
      return;
    }

    if (!previewMain) {
      previewMain = document.createElement("main");
      previewMain.className = `${main.className} sample-preview`;
    }
    if (previewMain.previousElementSibling !== main) main.after(previewMain);
    previewMain.hidden = false;
    loadPreview();
    if (!loaded || displayedView === view.id) return;
    for (const { id } of views) {
      previewMain.querySelector(`#${id}`).hidden = id !== view.id;
    }
    displayedView = view.id;
    window.scrollTo(0, 0);
  }

  function updateNavigation() {
    const nav = root.querySelector('nav[aria-label="Primary"]');
    if (!nav) return;
    for (const view of views) {
      if (!nav.querySelector(`[data-preview-link="${view.id}"]`)) nav.append(makeLink(view));
    }
    if (!navs.has(nav)) {
      nav.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-id]");
        if (button) clearPreviewRoute(button.dataset.id);
      }, true);
      navs.add(nav);
    }
    if (!initialViewSelected) {
      const monthly = nav.querySelector('button[data-id="monthly"]');
      if (!monthly) return;
      initialViewSelected = true;
      if (!selectedView() && new URLSearchParams(location.search).get("view") === "monthly") {
        monthly.click();
      }
    }
    syncRoute();
  }

  root.addEventListener("click", (event) => {
    if (event.target.closest('button[aria-label="FinAgent home"]')) clearPreviewRoute();
  }, true);
  window.addEventListener("hashchange", syncRoute);
  new MutationObserver(updateNavigation).observe(root, { childList: true, subtree: true });
  updateNavigation();
})();
