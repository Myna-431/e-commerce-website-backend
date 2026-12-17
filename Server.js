const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()
const app = express()
const PORT = process.env.PORT || 5000
app.use(cors())
app.use(express.json())
const userSchema= new mongoose.Schema({
orderid:{type:Number,require:false,unique:true},
productname:{type:String,require:false,default:true},
productcost:{type:Number},
orderplace:{type:String},
contactnumber:{type:String}
})
const infoschem=mongoose.model("user" ,userSchema)
app.post("/view",async(req,res) => {
console.log(req.body)
const use = await infoschem.create(req.body)
})
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("mongo db connected"))
.catch((err)=>console.error("mongo not connected",err.message))

app.get("/view/:id",async(req,res)=>{
    const use=await infoschem.findOne({orderid:req.params.id})
    res.send(use)
})
app.listen(PORT, () => {
console.log("app is working")
})

const productschema= new mongoose.Schema({
    name:String,
    email:String,
    pass:Number,
    num:Number
})

const details=mongoose.model("details",productschema)
app.post("/displayres",(req,res)=>{
    const item=details.create(req.body)
    console.log(req.body)
})

app.get("/displayres",async(req,res)=>{
    const display=await details.find()
    res.send(display)
})
app.get("/displayres/:name",async(req,res)=>{
    const display=await details.findOne({name:req.params.name})
    res.send(display)
})
app.put("/displayres/:name",async(req,res)=>{
    const display=await details.findOneAndUpdate({
        name:req.params.name
    },req.body,{new:true})
    res.json(display)
})
app.delete("/displayres/:name",async(req,res)=>{
    const display=await details.findOneAndDelete({
        name:req.params.name
    })
    res.json(display)
})

const orderSchema = new mongoose.Schema({
    productName: String,
    price: Number,
    name: String,
    email: String,
    phone: String,
    address: String
})

const Order = mongoose.model("Order", orderSchema)

app.post("/buy", async (req, res) => {
    try {
        const newOrder = await Order.create(req.body)
        res.json({
            message: "Order saved successfully",
            data: newOrder
        })
    } catch (error) {
        console.error(error)
        res.status(500).json({
            message: "Error saving order"
        })
    }
})