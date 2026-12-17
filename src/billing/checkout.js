export function applyPromo(order, promo) {
  return (order?.totalCents ?? 0) - (promo?.discountCents ?? 0);
}
