function canAdd(count, extra) {
  return count + extra <= 5;
}
for (const count of [3, 4, 5]) {
  console.log(count + 1, canAdd(count, 1));
}
