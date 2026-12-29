const os = require("os");

console.log("Platform:", os.platform());
console.log("CPU:", os.arch());
console.log("Free Memory:", os.freemem());
console.log("Home:", os.homedir());