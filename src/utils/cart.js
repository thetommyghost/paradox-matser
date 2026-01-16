const KEY = "paradox_cart_v1";

export function getCart() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export function saveCart(items) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

export function addToCart(item) {
  const cart = getCart();

  // نفس المنتج + نفس اللون
  const idx = cart.findIndex(
    (x) => x.id === item.id && (x.color || "") === (item.color || "")
  );

  if (idx !== -1) {
    cart[idx].qty = (cart[idx].qty || 1) + 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  saveCart(cart);
  return cart;
}

export function updateQty(id, color, qty) {
  const cart = getCart().map((x) => {
    if (x.id === id && (x.color || "") === (color || "")) {
      return { ...x, qty: Math.max(1, Number(qty) || 1) };
    }
    return x;
  });
  saveCart(cart);
  return cart;
}

export function removeFromCart(id, color) {
  const cart = getCart().filter(
    (x) => !(x.id === id && (x.color || "") === (color || ""))
  );
  saveCart(cart);
  return cart;
}

export function clearCart() {
  localStorage.removeItem(KEY);
}

export function cartTotal(cart = getCart()) {
  return cart.reduce((sum, x) => sum + (Number(x.price) || 0) * (x.qty || 1), 0);
}
