const seats = new Set();
function book(show, seat) {
  const key = show + "/" + seat;
  if (seats.has(key)) return "already taken";
  seats.add(key);
  return "confirmed";
}
console.log(book("noon", "A2"));
console.log(book("noon", "A2"));
console.log(book("night", "A2"));
