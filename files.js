// const fs=require("fs")
// const content="this is content to be written in the file"
// fs.writeFile("Big.txt",content,(err)=>{
//  if (err){
//     console.log("Error",err)
//  }
// console.log("file write successfully")
// });

const fs=require("fs")
fs.appendFile("Big1.txt", " hello world",(err)=>{
    if(err) throw err;
 console.log("file append successfully")

});