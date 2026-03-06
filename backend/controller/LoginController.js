const usertable=require("../models/SignupSchema")

const adduser=async(req,res)=>{
    try{
        const {mail,username,password}=req.body;
        const s = await usertable.findOne({username});
        if(s) return res.json({s,message:"user exists"})
        const newuser= new usertable(req.body)
        await newuser.save()
        res.json({newuser,message:"done"})
    }catch(err){
        res.json(err);
    }
}


const checkuser=async(req,res)=>{
    try{
        const {username,password}=req.body;
        const s= await usertable.findOne({username});
        if(s){
            if(s.password===password) return res.json({s,message:"done"});
            else return res.json({message:"password incorrect"});
        }
        return res.json({message:"not registered"})
    }catch(err){
        return res.json(err);
    }
}

module.exports = {adduser,checkuser}