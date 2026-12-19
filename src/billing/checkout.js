export function applyPromo(order, promo) {
  // Guard against missing promo objects; treat missing discount as 0.
  const discount = promo?.discountCents ?? 0;
  return order.totalCents - discount;
}
