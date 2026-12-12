// import express from 'express'
const express = require('express'); //by default express() is a function
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended : true}));
// middleware
app.use(function(req , res , next){
  console.log("middleware chalao");
  next();
});

app.use(function(req,res , next){
  console.log("middleware 2nd");
  next();
})


//routes
app.get('/about' , (req,res)=>{
  res.send("about page hnn ye");
})
app.get('/', (req, res) => {
  res.send('Hello World duniya kaisi hnn')
})


app.get('/paras' , (req , res)=>{
  res.send("paras ahuja is boss");
})


app.get('/profile' , function(req,res,next){
  return next(new Error("something went wrong"))
});//error ko handle krne ke liye next parameter hona chahiye..

//error handling
app.use((err, req, res, next) => {
 console.error(err.stack)
 res.status(500).send('something broke!')
});//from internet get this code



app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})

