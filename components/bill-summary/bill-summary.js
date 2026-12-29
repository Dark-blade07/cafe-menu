let discountRate = 0;
if (!loadCart()) {
  cart.set("caramel", 2).set("croissant", 1); // SAMPLE fallback
  $("notice").hidden = false;
}
const picked = name => document.querySelector(`[name="${name}"]:checked`).value;
const item = id => MENU.find(i => i.id === id);

function totals() {
  let sub = 0;
  cart.forEach((q, id) => sub += q * item(id).price);
  const discount = Math.round(sub * discountRate);
  const tax = Math.round((sub - discount) * 0.05);
  const tip = Math.round((sub - discount) * Number(picked("tip")) / 100);
  return {sub, discount, tax, tip, total: sub - discount + tax + tip};
}
const row = (label, value, cls = "") => `<p class="row ${cls}"><span>${label}</span><span>${value}</span></p>`;
const breakdown = t => row("Subtotal", money(t.sub))
  + (t.discount ? row("Discount (COFFEE10)", "−" + money(t.discount)) : "")
  + row("Tax (5% · SAMPLE)", money(t.tax)) + row("Tip", money(t.tip))
  + row("Grand Total", money(t.total), "grand");

function updateSums() {
  const t = totals();
  $("sums").innerHTML = breakdown(t);
  $("pay").textContent = cart.size ? `Pay ${money(t.total)} & Place Order` : "Pay & Place Order";
  $("pay").disabled = !cart.size;
  $("empty").hidden = cart.size > 0;
}
function renderLines() {
  $("lines").innerHTML = [...cart].map(([id, q]) => {
    const {name, price} = item(id);
    const b = (d, label, aria) => `<button type="button" data-id="${id}" data-d="${d}" aria-label="${aria} ${name}">${label}</button>`;
    return `<li>${row(`<strong>${name}</strong>`, money(q * price))}<div class="qty">${b(-1,"−","Remove one")}<span>${q}</span>${b(1,"+","Add one")}</div></li>`;
  }).join("");
  updateSums();
}
$("lines").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  const {id, d} = b.dataset;
  const q = cart.get(id) + Number(d);
  q > 0 ? cart.set(id, q) : cart.delete(id);
  saveCart();
  renderLines();
  (document.querySelector(`[data-id="${id}"][data-d="${d}"]`) || $("bill-title")).focus({preventScroll:true});
});
document.querySelectorAll('[name="tip"]').forEach(r => r.addEventListener("change", updateSums));
renderLines();
