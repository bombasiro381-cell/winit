export function applyPromo(order, promo) {
  // Guard against undefined promo objects
  if (!promo) {
    return order.totalCents;
  }
  const discount = promo.discountCents ?? 0;
  return order.totalCents - discount;
}
