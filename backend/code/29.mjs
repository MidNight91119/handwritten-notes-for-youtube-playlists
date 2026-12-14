const schema = {
  required: ["id"],
  properties: { id: { type: "integer" } }
};
function check(book) {
  const has = schema.required.every(k => k in book);
  return has && Number.isInteger(book.id);
}
for (const b of [{ id: 42 }, { id: "42" }, {}]) {
  console.log(JSON.stringify(b), check(b));
}
