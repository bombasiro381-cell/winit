export function applyPromo(order, promo) {
  // Safely handle missing or malformed promo objects
  const discount = promo && typeof promo.discountCents === 'number'
    ? promo.discountCents
    : 0;
  return order.totalCents - discount;
}
