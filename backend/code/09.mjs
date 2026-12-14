function check(start, end) {
  const hour = s => typeof s === "string"
    && /^[0-9]{2}$/.test(s) && Number(s) < 24;
  if (!hour(start)) return "check start";
  if (!hour(end)) return "check end";
  const length = Number(end) - Number(start);
  return length > 0 ? length + " hours" : "order";
}
console.log(check("09", "11"));
console.log(check("13", "11"));
console.log(check("09", "29"));
