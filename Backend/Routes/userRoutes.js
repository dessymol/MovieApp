const express=require('express');
const router=express.Router();
const userModel = require('../Models/userModel');
const jwt=require('jsonwebtoken')

router.post('/userregister', async (req, res) => {
  try {

    const { name, email, password } = req.body;

    // simple validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // check if user already exists
    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = new userModel({
      name,
      email: email.toLowerCase().trim(),
      password
    });

    await newUser.save();

    res.status(201).json({ message: "User registered successfully" });

  } catch (error) {
    console.log("REGISTER ERROR:", error.message);
    res.status(500).json({ message: "Registration failed", error: error.message });
  }
});

router.post('/login',async(req,res)=>{
    try{
    const user=await userModel.findOne({userName:req.body.userName,password:req.body.password});
    console.log(user);
    if(user.userName==req.body.userName & user.password==req.body.password){
        // res.json({message:"Login successfull"})
        const payload={uname:req.body.userName,pwd:req.body.password};
        const token=jwt.sign(payload,"secretkey")
        res.status(200).send({message:"Login successfull",usertoken:token})
    }
    }
    catch(error){
        
       res.status(500).json({message:"inavid cridentials ",error}); 
    }
});
module.exports=router;