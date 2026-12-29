const form = $("form");

function syncFields() {
  const type = picked("type");
  $("table-row").hidden = type !== "Dine-in";
  $("street-row").hidden = type !== "Delivery";
  $("counter").disabled = type === "Delivery";
  if (type === "Delivery" && $("counter").checked) document.querySelector('[value="Card"]').checked = true;
  document.querySelectorAll("[data-pay]").forEach(el => el.hidden = el.dataset.pay !== picked("method"));
}
form.addEventListener("change", syncFields);

$("card").addEventListener("input", e =>
  e.target.value = e.target.value.replace(/\D/g, "").slice(0, 19).replace(/(.{4})(?=.)/g, "$1 "));
$("expiry").addEventListener("input", e => {
  const d = e.target.value.replace(/\D/g, "").slice(0, 4);
  e.target.value = d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d;
});
$("cvc").addEventListener("input", e => e.target.value = e.target.value.replace(/\D/g, ""));
const upiValid = () => /^[\w.-]+@[\w.-]+$/.test($("upi").value.trim());
$("upi").addEventListener("input", () => $("verified").hidden = !upiValid());

function applyPromo() {
  // INTEGRATION HOOK: POST /api/promo
  const ok = $("code").value.trim().toUpperCase() === "COFFEE10";
  discountRate = ok ? 0.1 : 0;
  $("promo-msg").className = ok ? "ok" : "error";
  $("promo-msg").textContent = ok ? "✓ SAMPLE 10% discount applied" : "That code isn’t valid. Try COFFEE10.";
  updateSums();
}
$("apply").addEventListener("click", applyPromo);
$("code").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); applyPromo(); } });

function validate() {
  const val = id => $(id).value.trim();
  const checks = [["name", val("name"), "Enter your full name."],
    ["email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val("email")), "Enter a valid email address."]];
  if (picked("type") === "Delivery") checks.push(["street", val("street"), "Enter your street address."]);
  if (picked("method") === "Card") {
    const [, mm, yy] = val("expiry").match(/^(\d{2})\/(\d{2})$/) || [];
    checks.push(["card", /^\d{13,19}$/.test(val("card").replace(/ /g, "")), "Enter a 13–19 digit mock card number."],
      ["expiry", mm >= 1 && mm <= 12 && new Date(2000 + Number(yy), Number(mm), 1) > new Date(), "Enter a future expiry as MM/YY."],
      ["cvc", /^\d{3,4}$/.test(val("cvc")), "Enter a 3 or 4 digit CVC."]);
  }
  if (picked("method") === "UPI / Wallet") checks.push(["upi", upiValid(), "Enter a UPI ID like name@bank."]);
  document.querySelectorAll(".in").forEach(i => i.removeAttribute("aria-invalid"));
  const bad = checks.find(c => !c[1]);
  $("error").textContent = bad ? bad[2] : "";
  if (bad) { $(bad[0]).setAttribute("aria-invalid", "true"); $(bad[0]).focus(); }
  return !bad;
}
