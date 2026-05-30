const express = require("express");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const app = express();
app.use(express.json());

const User = require("./user");
const SECRET = "key";

mongoose.connect("")
.then(()=>console.log("Database is connected"))
.catch(err => console.log(err));

app.post("/register",async(req,res)=>{
    const {email,password} = req.body;
    const hash = await bcrypt.hash(password,10);
    await User.create({email,password:hash});
    res.json({msg:"Registerd"});
});

app.post("/login",async(req,res)=>{
    const {email,password} = req.body;
    const user = await User.findOne({email});
    if(!user);
    const ok = await bcrypt.compare(password,user.password);
    if(!ok);
    const token =  jwt.sign({id:user_.id},SECRET);

    res.json({token});
});

app.get("/profile",async(req,res)=>{
    const token = req.headers.authorization?.split(" ")[1];
    if(!token);
    const data = jwt.verify(token,SECRET);

})