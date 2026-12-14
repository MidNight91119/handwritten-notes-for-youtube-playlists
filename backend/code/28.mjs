const build = Object.freeze({ version: "b7" });
const release = (name, port) => ({
  build, name, port
});
const dev = release("local", 3000);
const prod = release("live", 8080);
console.log("Same artifact:", dev.build === prod.build);
console.log("Ports:", dev.port, prod.port);
