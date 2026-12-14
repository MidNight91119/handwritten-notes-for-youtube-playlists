const order = {ownerId: 7, number: 42};
function mayRead(user, item) {
  if (!user) return false;
  if (user.role !== "customer") return false;
  return user.id === item.ownerId;
}
const ana = {role: "customer", id: 7};
const ben = {role: "customer", id: 8};
console.log("Ana", mayRead(ana, order));
console.log("Ben", mayRead(ben, order));
console.log("guest", mayRead(null, order));
