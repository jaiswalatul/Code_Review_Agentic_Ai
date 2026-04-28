const express=require("express");
import path from path

const aiRoutes=require('./routes/ai.route')

const cors=require('cors')


const _dirname=path.resolve

express(); // a server create ho gya

const app=express();

app.use(cors())

app.use(express.json()) // for post req specifically

app.use('/ai',aiRoutes)

app.use(express.static(path.join(_dirname,"/Frontend/dist")))

app.get('*',(_,res)=>{
    res.sendFile(path.resolve(_dirname,"Frontend","dist","index.html"))
})

// dummy route to test
app.get('/',(req,res)=>{
    res.send("hello world")
    // slace(/) route pe koi request aayengin then i will send resp hellow wordl
})

module.exports=app