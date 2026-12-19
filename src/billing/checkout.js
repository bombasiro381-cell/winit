export function applyPromo(order, promo) {
  // Guard against missing or malformed promo objects
  if (!promo || typeof promo.discountCents !== 'number') {
    return order.totalCents;
  }
  return order.totalCents - promo.discountCents;
}
