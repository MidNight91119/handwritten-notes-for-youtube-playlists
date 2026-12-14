const ms = [...Array(95).fill(20), ...Array(5).fill(500)];
ms.sort((a, b) => a - b);
const p = n => ms[Math.ceil(ms.length * n / 100) - 1];
const mean = ms.reduce((a, b) => a + b, 0) / ms.length;
console.log("Mean", mean, "ms");
console.log("p50", p(50), "ms");
console.log("p99", p(99), "ms");
