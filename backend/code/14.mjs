const jobs = [42, 43, 42];
const completed = new Set();
for (const id of jobs) {
  if (completed.has(id)) continue;
  completed.add(id);
  console.log("saved export", id);
}
console.log("unique", completed.size);
