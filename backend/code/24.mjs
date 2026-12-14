const row = { key: "books/42/covers/8", bytes: 512 };
const objects = new Map();
function state() {
  const actual = objects.get(row.key);
  return actual === row.bytes ? "ready" : "pending";
}
console.log(state());
objects.set(row.key, 493);
console.log(state());
objects.set(row.key, 512);
console.log(state());
