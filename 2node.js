//package json tells about the details about my project
//file system
const fs = require('fs');

// to create and write in a file =>
// fs.writeFile("hey.txt" , "hey kaise ho" , function(err){
//     if(err){
//         console.log(err);
//     }
//     else console.log("done");
// })


// fs.appendFile("hey.txt" , " mai toh aacha hu" , function(err){
//     if(err){
//         console.log(err);
//     }
//     else console.log("done");
// })


// fs.rename("hey.txt" , "hello.txt" , function(err){
//     if(err) console.log(err);
//     else console.log("done");
// })


fs.copyFile("hello.txt" , "./copy/copy.txt" , function(err){
    if(err)console.log(err);
    else console.log("done-copyfile");
})