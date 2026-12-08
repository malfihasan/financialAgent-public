(() => {
  const root = document.getElementById("root");
  let initialViewSelected = false;

  function updateNavigation() {
    const nav = root.querySelector('nav[aria-label="Primary"]');
    if (!nav) return;

    for (const [id, label] of [
      ["budget", "Budget"],
      ["transactions", "Transactions"],
      ["net-worth", "Net worth"],
    ]) {
      if (nav.querySelector(`[data-preview-link="${id}"]`)) continue;
      const link = document.createElement("a");
      link.dataset.previewLink = id;
      link.href = `./preview.html#${id}`;
      link.className = "relative flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground";
      link.textContent = label;
      nav.append(link);
    }

    if (!initialViewSelected) {
      const monthly = nav.querySelector('button[data-id="monthly"]');
      if (!monthly) return;
      initialViewSelected = true;
      if (new URLSearchParams(location.search).get("view") === "monthly") {
        monthly.click();
      }
    }
  }

  new MutationObserver(updateNavigation).observe(root, { childList: true, subtree: true });
  updateNavigation();
})();
