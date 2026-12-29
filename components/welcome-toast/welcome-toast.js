// Change the ordering destination here. The HTML hrefs are the no-JavaScript fallback.
const ORDER_PAGE_URL = "menu.html";
// Keep false for real deployment alongside menu.html.
// Set true to test inside an isolated preview.
const PREVIEW_ONLY = false;

const toast = document.querySelector(".toast");

document.querySelectorAll("a[data-order]").forEach(link => {
  link.href = ORDER_PAGE_URL;
  const handle = event => {
    // INTEGRATION HOOK: track "order link clicked" analytics here
    if (!PREVIEW_ONLY) return; // native navigation
    event.preventDefault();
    const message = document.createElement("span");
    message.textContent = "SAMPLE preview — hyperlink targets: " + ORDER_PAGE_URL;
    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "Dismiss";
    close.onclick = () => { toast.replaceChildren(); link.focus(); };
    toast.replaceChildren(message, close);
  };
  link.addEventListener("click", handle);
  link.addEventListener("auxclick", e => { if (e.button === 1) handle(e); });
});
