const CART_KEY = "artsyCafeCart"; // [{id, qty}]
const cart = new Map();

// Returns false when nothing has been saved yet
function loadCart() {
  try {
    const saved = localStorage.getItem(CART_KEY);
    if (saved === null) return false;
    JSON.parse(saved).forEach(({id, qty}) => {
      if (MENU.some(i => i.id === id) && Number.isInteger(qty) && qty > 0) cart.set(id, qty);
    });
    return true;
  } catch { return false; }
}

function saveCart() {
  try { localStorage.setItem(CART_KEY, JSON.stringify([...cart].map(([id, qty]) => ({id, qty})))); } catch {}
}
