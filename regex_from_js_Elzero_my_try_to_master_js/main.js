//import defaultExport from "./ipVtester.js";
const { default: ipV4Checker } = require("./ipVtester.js");

console.log(ipV4Checker("192.168.1.2"));

console.log(ipV4Checker("192.168.1.2"));
console.log(ipV4Checker("192.168.2.0"));
console.log(ipV4Checker("192.256.1.133"));
