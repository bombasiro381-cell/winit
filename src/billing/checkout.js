export function applyPromo(order, promo) {
  // Guard against missing or malformed promo objects
  if (!promo) {
    console.warn('applyPromo called without a valid promo object', { order, promo });
    return order.totalCents;
  }
  const discount = typeof promo.discountCents === 'number' ? promo.discountCents : 0;
  return order.totalCents - discount;
}
