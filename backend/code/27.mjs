import assert from "node:assert/strict";
const shipsFree = total => total >= 50;
const changed = total => total > 50;
const cases = [[49, false], [50, true], [51, true]];
for (const [total, expected] of cases) {
  assert.equal(shipsFree(total), expected);
  if (changed(total) !== expected) {
    console.log("Caught change at", total);
  }
}
console.log("Original rule passed");
