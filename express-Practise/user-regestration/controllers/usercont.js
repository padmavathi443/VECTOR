const um=require("../models/usermodel")
let bcrypt=require("bcrypt")

let jwt=require("jsonwebtoken")

let add=async(req,res)=>{
    try{
        let obj=await um.findById(req.body._id)//check if user is already exits
        if(obj){
            res.json({"msg":"account exits with given email"})//if there display thiss
        }
        else{
            let pwdhash=await bcrypt.hash(req.body.pwd,10)//if not there take the password from req.body
            let data=new um({...req.body,"pwd":pwdhash})
            await data.save()

            res.json({"msg":"account created"})
        }

    }
    catch{
        res.json({"msg":"error in reg"})
    }

    
}

let login =async(req,res)=>{
    try{
        let obj=await um.findById(req.body._id)//check if email exits..
        if(obj){
            let f=await bcrypt.compare(req.body.pwd,obj.pwd)
        
        if(f){
            res.json({"token":jwt.sign({"_id":obj._id},"1234"),"name":obj.name,"role":obj.role})

        }
        else{
            res.json({"msg":"check password"})
        }
    }
    else{
        res.json({"msg":"check mail"})
    }

    }

    catch{
        res.json({"msg":"error in login"})
    }
}
module.exports={add,login}