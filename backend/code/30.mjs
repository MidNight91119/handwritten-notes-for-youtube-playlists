const seen = new Set();
let stock = 3;
for (const id of ["A", "A", "B"]) {
  if (seen.has(id)) continue;
  seen.add(id);
  stock -= 1;
}
console.log("units left", stock);
