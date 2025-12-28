let express=require("express")
const { mongoose } = require("mongoose")
let empsch=new mongoose.Schema({
    "_id":Number,
    "Name":String,
    "Position":String,
    "Salary":String,
    "Age":String,
    "Gender":String

})
let emp= mongoose.model("user",empsch)
mongoose.connect("mongodb://localhost:27017/mongodbemployee").then(()=>{
    console.log("conok")
}).catch(()=>{
    console.log("check connection")
})
let app=express()
app.use (express.json())
app.post("/add",(req,res)=>{
    let data =new emp(req.body)
    data.save().then(()=>{
        res.json({"msg":"record added"})
    }).catch((err)=>{
        console.log(err)
        res.json({"msg":"error in adding the record"})
    })
    
})
app.get("/",(req,res)=>{
    emp.find().then((data)=>{
        res.json(data)
    }).catch(()=>{
        res.json({"msg":"error in retreiving data"})
    })})
app.get("/search/:id",(req,res)=>{
    emp.findById(req.params.id).then((data)=>{
res.json(data)
    }).catch(()=>{
        res.json({"msg":"Error in retrieving data"})
    })
})
app.get("/search/:fn/:val",(req,res)=>{
    emp.find({[req.params.fn]:req.params.val}).then((data)=>{
        res.json(data)
    }).catch(()=>{
        res.json({"msg":"error "})
    })
})
app.listen(5002)