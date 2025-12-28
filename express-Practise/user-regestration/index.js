let express=require("express")
let mongoose=require("mongoose")

const rt=require("./routes/userroutes")

mongoose.connect("mongodb://localhost:27017/student").then(()=>{
    console.log("connection ok")
})

let app=express()
app.use(express.json())
app.use("/",rt)
app.listen(5000)
