(() => {
  const root = document.getElementById("root");
  const charts = new WeakMap();
  const monthlySections = new WeakMap();

  function directChildWithHeading(parent, text) {
    return [...parent.children].find((child) =>
      [...child.querySelectorAll("h2, h3")].some((heading) => heading.textContent.trim() === text)
    );
  }

  function setHidden(element, hidden) {
    if (element) element.toggleAttribute("data-demo-hidden", hidden);
  }

  function addChartTab(tabs, label, mode, state) {
    const item = document.createElement("span");
    item.className = "chart-toggle-item";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chart-toggle-btn demo-chart-tab";
    button.setAttribute("role", "tab");
    button.setAttribute("aria-label", label);
    button.textContent = label;
    button.addEventListener("click", () => {
      const bars = tabs.querySelector('[aria-label="Bars"]');
      if (bars.getAttribute("aria-selected") !== "true") bars.click();
      state.mode = mode;
      update();
    });
    item.append(button);
    tabs.append(item);
    return button;
  }

  function updatePie(card, state) {
    const segments = [...card.querySelectorAll(".flow-spending-segment")].map((segment) => ({
      label: segment.title,
      color: segment.style.background,
      percent: Number.parseFloat(segment.style.width),
    })).filter((segment) => segment.label && segment.color && Number.isFinite(segment.percent));
    const signature = JSON.stringify(segments);
    if (state.pieSignature === signature) return;
    state.pieSignature = signature;
    state.pie.replaceChildren();

    if (!segments.length) {
      state.pie.textContent = "No sample spending is available for this period.";
      return;
    }

    const circle = document.createElement("div");
    circle.className = "demo-pie-circle";
    circle.setAttribute("role", "img");
    circle.setAttribute("aria-label", "Sample spending by category");
    let offset = 0;
    circle.style.background = `conic-gradient(${segments.map((segment) => {
      const start = offset;
      offset += segment.percent;
      return `${segment.color} ${start}% ${offset}%`;
    }).join(", ")})`;
    const legend = document.createElement("div");
    legend.className = "demo-pie-legend";
    for (const segment of segments) {
      const row = document.createElement("div");
      const marker = document.createElement("span");
      marker.style.background = segment.color;
      row.append(marker, document.createTextNode(segment.label));
      legend.append(row);
    }
    state.pie.append(circle, legend);
  }

  function updateChart(main) {
    const chartContainer = directChildWithHeading(main, "Where Money Goes");
    const table = directChildWithHeading(main, "Category Detail");
    const card = chartContainer?.matches(".card") ? chartContainer : chartContainer?.querySelector(".card");
    const tabs = card?.querySelector('[role="tablist"][aria-label="Chart type"]');
    if (!card || !tabs || !table) return;

    let state = charts.get(card);
    if (!state) {
      state = {
        mode: "native",
        nativeMode: tabs.querySelector('[aria-selected="true"]')?.getAttribute("aria-label") || "Bars",
        pieSignature: null,
      };
      state.pie = document.createElement("div");
      state.pie.className = "demo-pie";
      state.pieButton = addChartTab(tabs, "Pie charts", "pie", state);
      state.tableButton = addChartTab(tabs, "Table", "table", state);
      card.append(state.pie);
      tabs.addEventListener("click", (event) => {
        const label = event.target.closest("button")?.getAttribute("aria-label");
        if (label === "Bars" || label === "Heatmap") {
          state.mode = "native";
          state.nativeMode = label;
          update();
        }
      });
      charts.set(card, state);
    }

    card.dataset.demoChart = state.mode;
    setHidden(state.pie, state.mode !== "pie");
    setHidden(table, state.mode !== "table");
    for (const [button, selected] of [
      [state.pieButton, state.mode === "pie"],
      [state.tableButton, state.mode === "table"],
    ]) {
      button.setAttribute("aria-selected", String(selected));
      button.classList.toggle("active", selected);
    }
    for (const button of tabs.querySelectorAll('[aria-label="Bars"], [aria-label="Heatmap"]')) {
      const selected = state.mode === "native" && button.getAttribute("aria-label") === state.nativeMode;
      button.setAttribute("aria-selected", String(selected));
      button.classList.toggle("active", selected);
    }
    if (state.mode === "pie") updatePie(card, state);
  }

  function accordion(label, summary, state, key) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "demo-monthly-accordion";
    const text = document.createElement("span");
    const title = document.createElement("strong");
    title.textContent = label;
    const detail = document.createElement("small");
    detail.textContent = summary;
    text.append(title, detail);
    const chevron = document.createElement("span");
    chevron.className = "demo-chevron";
    chevron.setAttribute("aria-hidden", "true");
    chevron.textContent = "⌄";
    button.append(text, chevron);
    button.addEventListener("click", () => {
      state[key] = !state[key];
      update();
    });
    return button;
  }

  function updateMonthly(main) {
    const spendingTitle = directChildWithHeading(main, "The charges that mattered this month.");
    const spending = directChildWithHeading(main, "Top Merchants");
    const accountsTitle = directChildWithHeading(main, "How each account flows this month.");
    const accounts = directChildWithHeading(main, "By Account");
    const breakdownTitle = directChildWithHeading(main, "Accounts and methods, this month.");
    const breakdown = directChildWithHeading(main, "How It Was Categorized");
    if (!spendingTitle || !spending || !accountsTitle || !accounts || !breakdownTitle || !breakdown) return;
    const bank = directChildWithHeading(breakdown, "By Bank");
    const rules = directChildWithHeading(breakdown, "How It Was Categorized");
    if (!bank || !rules) return;

    let state = monthlySections.get(main);
    if (!state) {
      state = { spending: false, accounts: false, rules: false };
      state.spendingButton = accordion("Spending detail", "Sample merchants and largest charges", state, "spending");
      state.accountsButton = accordion("Accounts", "Sample account and bank flows", state, "accounts");
      state.rulesButton = accordion("Rule in details", "Sample categorization stages", state, "rules");
      monthlySections.set(main, state);
    }
    if (!state.spendingButton.isConnected) spendingTitle.before(state.spendingButton);
    if (!state.accountsButton.isConnected) accountsTitle.before(state.accountsButton);
    if (!state.rulesButton.isConnected) rules.before(state.rulesButton);
    breakdown.classList.add("demo-monthly-breakdown");
    setHidden(spendingTitle, !state.spending);
    setHidden(spending, !state.spending);
    setHidden(accountsTitle, !state.accounts);
    setHidden(accounts, !state.accounts);
    setHidden(breakdownTitle, true);
    setHidden(bank, !state.accounts);
    setHidden(rules, !state.rules);
    for (const key of ["spending", "accounts", "rules"]) {
      state[`${key}Button`].setAttribute("aria-expanded", String(state[key]));
    }
  }

  function update() {
    const main = root.querySelector("main");
    if (!main) return;
    updateChart(main);
    if (main.querySelector(".month-picker")) updateMonthly(main);
  }

  let scheduled = false;
  new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      update();
    });
  }).observe(root, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["style", "title"],
  });
  update();
})();
