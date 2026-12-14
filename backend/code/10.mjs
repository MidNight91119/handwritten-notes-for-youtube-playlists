const free = new Set([42]);
const repo = { claim: id => free.delete(id) };
function borrow(id) {
  return repo.claim(id) ? "created" : "busy";
}
function handle(ctx, id) {
  const result = borrow(id);
  console.log(ctx.trace, result);
}
handle({trace: "r21"}, 42);
handle({trace: "r22"}, 42);
