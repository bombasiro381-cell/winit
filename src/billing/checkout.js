export function applyPromo(order, promo) {
  return order.totalCents - promo.discountCents;
}
