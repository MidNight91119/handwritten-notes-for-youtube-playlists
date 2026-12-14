const roles = new Map([["P7", "editor"]]);
const grants = new Map([
  ["viewer", ["read"]],
  ["editor", ["read", "edit"]]
]);
function mayEdit(project) {
  const role = roles.get(project);
  return grants.get(role)?.includes("edit") ?? false;
}
console.log("P7", mayEdit("P7"));
console.log("P8", mayEdit("P8"));
