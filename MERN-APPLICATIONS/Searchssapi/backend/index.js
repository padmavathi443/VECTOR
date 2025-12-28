let mongoose= require("mongoose")
let express= require("express")
let cors = require('cors')
let work=new mongoose.Schema({
    "_id":Number,
    "name":String,
    "cat":String,
    "phno":Number,
    "price":Number,
    "rating":Number

})
let um=new mongoose.model("user",work)
mongoose.connect("mongodb://localhost:27017/service").then(()=>{
    console.log("con ok")
}).catch(()=>{
    console.log("error")
})
 
let app=express()
app.use(cors())
app.use(express.json())
app.post("/add",(req,res)=>{
    let data= new um(req.body)
    data.save(). then(()=>{
        res.json({"msg":"data added"})
    }).catch(()=>{
        res.json({"msg":"error in data adding"})
    })
})
app.get("/",(req,res)=>{
    um.find().then((data)=>{
        res.json(data)
    }).catch(()=>{
        res.json({"msg":"error"})
    })
})


app.get("/cat/:id",(req,res)=>{
    um.find({"cat":req.params.id}).then((data)=>{
        res.json(data)
    }).catch(()=>{
        res.json({"msg":"error"})
    })
})


app.listen(3500)