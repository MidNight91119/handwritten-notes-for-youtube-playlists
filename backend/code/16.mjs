function order(qty) {
  if (!Number.isInteger(qty) || qty < 1)
    return [400, "Check quantity"];
  if (qty > 3) return [409, "Stock changed"];
  return [201, "Order created"];
}
for (const qty of [0, 4, 2]) {
  const [status, note] = order(qty);
  console.log(status, note);
}
