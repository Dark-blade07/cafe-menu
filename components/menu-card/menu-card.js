const cardTemplate = $("menu-card-template").innerHTML;
const fill = data => cardTemplate.replace(/{{(\w+)}}/g, (_, key) => data[key]);

$("menu").innerHTML = CATS.map(c => `
  <div data-cat="${c}"><h2 class="ribbon">${c}</h2><div class="grid">
  ${MENU.filter(i => i.cat === c).map(i => fill({id: i.id, name: i.name, desc: i.desc,
    price: money(i.price), icon: ICONS[i.icon], i: Math.min(MENU.indexOf(i), 6)})).join("")}
  </div></div>`).join("");

const button = (where, act, i, label, cls = "dark") =>
  `<button type="button" class="${cls}" data-key="${where}-${act}-${i.id}" data-act="${act}" data-id="${i.id}" aria-label="${act === "inc" ? "Add one" : act === "dec" ? "Remove one" : "Remove all"} ${i.name}">${label}</button>`;

const stepper = (where, i, q) =>
  `<div class="step">${button(where,"dec",i,"−")}<output>${q}</output>${button(where,"inc",i,"+")}</div>`;
