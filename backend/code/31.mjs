const old = { requests: 19000, errors: 19 };
const trial = { requests: 1000, errors: 9 };
const rate = x => x.errors / x.requests;
const gap = rate(trial) - rate(old);
const limit = 0.005;
console.log("gap in points", (100 * gap).toFixed(1));
console.log(gap > limit ? "hold" : "expand");
