export function applyPromo(order, promo) {
  // Guard against undefined or null promo objects
  if (!promo) {
    return order.totalCents;
  }
  return order.totalCents - promo.discountCents;
}
