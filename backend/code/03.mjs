let remaining = 1;
const phone = remaining;
const laptop = remaining;
function enrol() {
  if (remaining === 0) return "full";
  remaining -= 1;
  return "enrolled";
}
console.log("views", phone, laptop);
console.log(enrol(), enrol());
