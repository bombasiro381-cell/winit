export function applyPromo(order, promo) {
  // Guard against undefined or null promo objects to avoid TypeError
  const discount = promo?.discountCents ?? 0;
  return order.totalCents - discount;
}
