const CATS = [...new Set(MENU.map(i => i.cat))];

$("filters").innerHTML = ["All", ...CATS].map(c =>
  `<button type="button" data-filter="${c}" aria-pressed="${c === "All"}">${c}</button>`).join("");

document.addEventListener("click", e => {
  const filter = e.target.closest("[data-filter]");
  if (filter) {
    const c = filter.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach(b => b.setAttribute("aria-pressed", b === filter));
    document.querySelectorAll("[data-cat]").forEach(s => s.hidden = c !== "All" && s.dataset.cat !== c);
    $("menu").classList.remove("replay");
    void $("menu").offsetWidth; // restart the animation
    $("menu").classList.add("replay");
    return;
  }
});
