const url = require("url");

const myUrl = url.parse("http://localhost:3000/products?id=10", true);

console.log(myUrl.pathname);  // /products
console.log(myUrl.query);     // { id: '10' }