const history = [7, 8, 9];
let cursor = 7;
const replay = history.filter(id => id > cursor);
const live = [9, 10];
for (const id of [...replay, ...live]) {
  if (id <= cursor) continue;
  console.log("Apply event", id);
  cursor = id;
}
