// const os = require("os");
// const path = require("path")
// console.log(os.freemem())
// console.log(os.totalmem())
// console.log(os.arch())
// console.log(os.platform())
// console.log(path.dirname())
// console.log(__dirname)
// console.log(__filename)

// create

const fs = require('fs');
fs.writeFile('Laiba.txt','hello this is a new file', (err)=>{
    if (err) {
        console.error('Error creating the file:', err);
    } else {
        console.log('File created successfully!');
    }
});

// Update

fs.appendFile('Laiba.txt','\n hello this is a new file', (err)=>{
    if (err) {
        console.error('Error appending  file:', err);
    } else {
        console.log('Appended text file successfully!');
    }
});

// //Read

// fs.readFile('Laiba.txt','hello this is a new file', (err)=>{
//     if (err) {
//         console.error('Error reading  file:', err);
//     } else {
//         console.log('File contents:', data);
//     }
// });

// fs.appendFile('Laiba.txt', '\nThis is an appended line!', (err) => {
//     if (err) {
//         console.error('Error appending to the file:', err);
//     } else {
//         console.log('Appended text to the file successfully!');
//     }
// });

// //Delete

// fs.unlink('Laiba.txt', (err) => {
//     if (err) {
//         console.error('Error deleting file:', err);
//     } else {
//         console.log('File deleted successfully!');
//     }
// });