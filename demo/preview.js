(() => {
  const views = ["budget", "transactions", "net-worth"];
  const requested = location.hash.slice(1);
  location.replace(`./#${views.includes(requested) ? requested : "budget"}`);
})();
