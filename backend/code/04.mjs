function total(q) {
  if (!Number.isInteger(q)) return "invalid";
  if (q < 1) return "invalid";
  return q <= 5 ? 120 * q : "invalid";
}
for (const q of [3, 5, 2.5]) {
  console.log(q, total(q));
}
