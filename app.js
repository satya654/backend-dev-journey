const express = require('express');

const app = express();


app.get("/Home",(req,res)=>{
    res.send('welcome to home page')
})
app.listen(3000,()=>{
    console.log("Server is runnung at port 3000")
})

