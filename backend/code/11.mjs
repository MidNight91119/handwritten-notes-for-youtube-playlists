const tasks = [[2, 13], [3, 7], [2, 12]];
tasks.sort(([a, i], [b, j]) => a === b ? i - j : a - b);
const page = tasks.slice(0, 1);
const [time, id] = page[0];
const next = tasks.filter(([t, i]) =>
  t === time ? i > id : t > time
);
console.log("page one", page[0][1]);
console.log("remaining", next.map(x => x[1]).join());
