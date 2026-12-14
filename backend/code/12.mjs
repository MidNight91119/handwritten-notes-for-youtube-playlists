const rows = [
  {order: 42, qty: 2, cents: 300},
  {order: 42, qty: 1, cents: 450},
  {order: 43, qty: 1, cents: 200}
];
const lines = rows.filter(r => r.order === 42);
const total = lines.reduce(
  (sum, r) => sum + r.qty * r.cents, 0);
console.log(lines.length, "lines");
console.log(total, "cents");
