let express=require("express")
let mongoose=require("mongoose")

let stdsch=new mongoose.Schema({
    "_id":Number,
    "name":String,
    "dept":String,
    "marks":Number,
    "address":String
})

let sm = mongoose.model("student",stdsch)

mongoose.connect("mongodb://localhost:27017/students").then(()=>{
    console.log("Connection ok");
    
}).catch(()=>{
    console.log("error in con");
    
})

let app=express()
app.use(express.json())

app.listen(5000)

app.post("/add",(req,res)=>{
    let data=new  sm(req.body)
    data.save().then(()=>{
        res.json({"msg":"record added"})
    }).catch(()=>{
        res.json({"msg":"error in adding"})
        
    })

})

app.get("/",(req,res)=>{
    sm.find().then((data)=>{
        res.json(data)
        
    }).catch(()=>{
        res.json({"msg":"error in getting data"})
    })
})

app.get("/search/:id",(req,res)=>{
    sm.findById(req.params.id).then((data)=>{
        res.json(data)
    }).catch(()=>{
        res.json({"msg":"error in getting data"})
    })
})

app.get("/search/:fn/:val",(req,res)=>{
    sm.find({[req.params.fn]:req.params.val}).then((data)=>{
        res.json(data)
    }).catch(()=>{
        res.json({"msg":"errorr in getting data"})
    })

})