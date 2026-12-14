function workers(raw) {
  const n = Number(raw ?? "2");
  if (!Number.isInteger(n) || n < 1 || n > 16)
    throw Error("WORKERS must be 1 to 16");
  return n;
}
console.log(workers(undefined), workers("8"));
try { workers("0"); }
catch (err) { console.log(err.message); }
