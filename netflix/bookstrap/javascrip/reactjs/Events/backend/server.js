const express=require('express')
const app=express();
const connectDB=require('./config/db')

require('dotenv').config();
connectDB();
app.get('/',(req,res)=>{
    res.send("This is the backend server")
})
app.get('/about',(req,res)=>{
    res.send("This is about")
})
const port=process.env.PORT;
app.listen(port,()=>{
    console.log(`http://Localhost:${port}`)
})