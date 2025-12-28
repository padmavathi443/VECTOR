let express=require("express")
const {add,login}=require("../controllers/usercont")
let rt=new express.Router()
rt.post("/reg",add)
rt.post("/login",login)
module.exports=rt
