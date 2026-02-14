const fs = require("fs");

console.log("before");
console.log(fs.readFileSync("./sample.txt").toString());

console.log("after");

console.log(process.argv);
console.log(process.memoryUsage());
console.log(global);
