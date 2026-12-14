const cache = new Map();
let price = 300;
function read(now) {
  const hit = cache.get(7);
  if (hit && now < hit.until) return hit.value;
  cache.set(7, {value: price, until: now + 10});
  return price;
}
console.log(read(0));
price = 450;
console.log(read(9), read(10));
