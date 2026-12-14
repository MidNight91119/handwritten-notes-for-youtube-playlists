let count = 0;
async function add() {
  const before = count;
  await Promise.resolve();
  count = before + 1;
}
await Promise.all([add(), add()]);
console.log("Overlapped:", count);
count = 0;
await add(); await add();
console.log("Sequential:", count);
