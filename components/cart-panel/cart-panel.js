function totals() {
  let count = 0, sub = 0;
  cart.forEach((q, id) => { count += q; sub += q * MENU.find(i => i.id === id).price; });
  const tax = Math.round(sub * 5 / 100);
  return {count, sub, tax, total: sub + tax};
}

function render() {
  MENU.forEach(i => {
    const q = cart.get(i.id);
    document.querySelector(`[data-control="${i.id}"]`).innerHTML = q
      ? stepper("menu", i, q)
      : button("menu","inc",i,"Add","dark wide");
  });
  $("lines").innerHTML = [...cart].map(([id, q]) => {
    const i = MENU.find(x => x.id === id);
    return `<li><div class="line"><strong>${i.name}</strong><span>${money(q * i.price)}</span></div>
      <div class="line">${stepper("cart", i, q)}${button("cart","remove",i,"Remove","text")}</div></li>`;
  }).join("");
  const t = totals();
  $("sub").textContent = money(t.sub);
  $("tax").textContent = money(t.tax);
  $("total").textContent = money(t.total);
  $("empty").hidden = t.count > 0;
  $("order").disabled = !t.count;
  $("jump").hidden = !t.count;
  $("jump").textContent = `View cart · ${t.count} item${t.count === 1 ? "" : "s"} · ${money(t.total)}`;
}
function addItem(id) {
  cart.set(id, (cart.get(id) || 0) + 1);
  render();
  toast(`${MENU.find(i => i.id === id).name}: ${cart.get(id)} in cart`);
}

document.querySelectorAll("[data-quick]").forEach(chip => chip.addEventListener("click", () => {
  addItem(chip.dataset.quick);
  $("cart-title").focus({preventScroll:true});
}));


// Quantity buttons on both the cards and the cart
document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]");
  if (!b) return;
  const {act, id, key} = b.dataset;
  const q = act === "remove" ? 0 : (cart.get(id) || 0) + (act === "inc" ? 1 : -1);
  q > 0 ? cart.set(id, q) : cart.delete(id);
  render();
  // Keep keyboard focus after the controls are redrawn
  const next = document.querySelector(`[data-key="${key}"]`)
    || (key.startsWith("menu") ? document.querySelector(`[data-control="${id}"] button`) : $("cart-title"));
  next.focus({preventScroll:true});
  const name = MENU.find(i => i.id === id).name;
  toast(q ? `${name}: ${q} in cart` : `${name} removed`);
});

$("order").addEventListener("click", () => {
  if (!cart.size) return;
  saveCart();
  location.href = "billing.html";
});
window.addEventListener("pagehide", saveCart);
window.addEventListener("pageshow", e => { if (e.persisted) location.reload(); });
