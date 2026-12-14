const item = { code: "007", quantity: 2 };
const text = JSON.stringify(item);
const bytes = new TextEncoder().encode(text);
const data = new TextDecoder().decode(bytes);
const copy = JSON.parse(data);
console.log(copy.code, typeof copy.code);
console.log(copy.quantity + 1);
console.log(copy === item);
