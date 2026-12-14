const books = ["Blue Sky", "Ocean Life", "Blue Ocean"];
const index = new Map();
books.forEach((book, i) => {
  for (const word of book.toLowerCase().split(" ")) {
    if (!index.has(word)) index.set(word, new Set());
    index.get(word).add(i + 1);
  }
});
const both = [...index.get("blue")].filter(
  id => index.get("ocean").has(id));
console.log(both, books[both[0] - 1]);
