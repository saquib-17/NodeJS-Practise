const path = require("path");

// Join
console.log(path.join("users", "images", "img"));

// Basename
console.log(path.basename("a/b/name.txt"));

// Extension
console.log(path.extname("name.txt"));

// Directory name
console.log(path.dirname("a/b/name/txt"));

const filePath = path.join("folders", "node", "app.js");
console.log(filePath);

const parseData = path.parse(filePath);
const resolveData = path.resolve(filePath);
const extn = path.extname(filePath);
const basename = path.basename(filePath);

console.log({
    parseData, 
    resolveData, 
    extn,
    basename
});