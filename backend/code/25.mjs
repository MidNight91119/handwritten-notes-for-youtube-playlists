const sizeMiB = 2000;
const chunk = 16;
const parallel = 5;
const parts = Math.ceil(sizeMiB / chunk);
const last = sizeMiB - chunk * (parts - 1);
console.log("Parts:", parts);
console.log("Last part in MiB:", last);
console.log("Batches:", Math.ceil(parts / parallel));
