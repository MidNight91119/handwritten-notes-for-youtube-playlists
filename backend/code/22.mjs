const active = [1, 7, 5];
for (let i = 0; i < 4; i++) {
  const k = active.indexOf(Math.min(...active));
  active[k]++;
}
console.log("Active on A, B, C:", active.join(", "));
