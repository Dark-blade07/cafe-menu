document.getElementById("to-preview").addEventListener("click", event => {
  event.preventDefault();
  const target = document.getElementById("preview");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  target.focus({ preventScroll: true });
  // INTEGRATION HOOK: track "menu preview viewed" analytics here
});
