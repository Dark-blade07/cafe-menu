let timer;
function toast(message) {
  $("toast").textContent = message;
  clearTimeout(timer);
  timer = setTimeout(() => $("toast").textContent = "", 2200);
}
