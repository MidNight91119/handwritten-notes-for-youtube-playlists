const ms = [25, 24, 22, 20, 19, 450, 21, 23, 26, 20];
const sorted = [...ms].sort((a, b) => a - b);
function percentile(p) {
  return sorted[Math.ceil(p * sorted.length) - 1];
}
console.log("p50", percentile(0.50), "ms");
console.log("p95", percentile(0.95), "ms");
