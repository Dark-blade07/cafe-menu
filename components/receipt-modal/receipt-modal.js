form.addEventListener("submit", e => {
  e.preventDefault();
  if ($("page").inert || !cart.size || !validate()) return;
  $("page").inert = true;
  $("pay").textContent = "Processing payment...";
  // INTEGRATION HOOK: POST /api/checkout
  setTimeout(showReceipt, 600);
});

function showReceipt() {
  const method = picked("method"), type = picked("type");
  $("receipt-title").textContent = method === "Pay at Counter" ? "Order confirmed · Pay at counter" : "Order confirmed · Paid (mock)";
  $("meta").textContent = `AC-${Math.floor(1000 + Math.random() * 9000)} · ${new Date().toLocaleString()}`;
  const extra = type === "Dine-in" && $("table").value.trim() ? `, table ${$("table").value.trim()}`
    : type === "Delivery" ? `, ${$("street").value.trim()}` : "";
  const via = method === "Card" ? "Card ending " + $("card").value.replace(/ /g, "").slice(-4) : method;
  const notes = $("notes").value.trim();
  $("who").textContent = `${$("name").value.trim()} · ${type}${extra} · ${via}${notes ? " · Note: " + notes : ""}`;
  $("items").innerHTML = [...cart].map(([id, q]) => `<li>${row(q + " × " + item(id).name, money(q * item(id).price))}</li>`).join("");
  $("paid").innerHTML = breakdown(totals());
  cart.clear();
  saveCart();
  form.reset();
  document.querySelector('[name="tip"]').checked = true;
  discountRate = 0;
  $("promo-msg").textContent = "";
  $("verified").hidden = true;
  syncFields();
  renderLines();
  $("modal").hidden = false;
  $("receipt-title").focus();
}
$("print").addEventListener("click", () => window.print());
document.addEventListener("keydown", e => {
  if (e.key !== "Escape" || $("modal").hidden) return;
  $("modal").hidden = true;
  $("page").inert = false;
  $("bill-title").focus();
});
