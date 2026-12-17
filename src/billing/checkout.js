export function applyPromo(order, promo) {
  // Guard against undefined promo; treat missing discount as 0 cents.
  const discount = promo?.discountCents ?? 0;
  return order.totalCents - discount;
}
