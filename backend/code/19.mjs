let draining = false, active = new Set();
function accept(id) {
  if (draining) return "defer";
  active.add(id);
  return "started";
}
console.log(accept("A"));
draining = true;
console.log(accept("B"), active.size);
active.delete("A");
console.log("safe to close", active.size === 0);
