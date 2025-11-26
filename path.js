const path = require("path");
const fileName = "Laiba.txt";
const filePath = path.join(__dirname, fileName);
console.log("Directory Name:", path.dirname(filePath));
console.log("File Name:", path.basename(filePath));
console.log("File Extension:", path.extname(filePath));
console.log("Absolute Path:", path.resolve(filePath));