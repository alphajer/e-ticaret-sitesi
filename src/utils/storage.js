export function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function removeKey(key) {
  localStorage.removeItem(key);
}

export function keyForCart(userId) {
  return `kage_cart_${String(userId || "").trim()}`;
}

export function keyForOrders(userId) {
  return `kage_orders_${String(userId || "").trim()}`;
}
