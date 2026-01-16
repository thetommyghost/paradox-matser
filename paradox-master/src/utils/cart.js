export function addToCart(item) {
  const key = "cart";
  const cart = JSON.parse(localStorage.getItem(key) || "[]");

  const existing = cart.find((x) => x.id === item.id && x.variant === item.variant);
  if (existing) existing.qty += 1;
  else cart.push({ ...item, qty: 1 });

  localStorage.setItem(key, JSON.stringify(cart));
}
