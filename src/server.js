const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(bodyParser.json());
const uri = "Your Mongo Uri";
mongoose
.connect(uri)
.then(()=>
console.log("MongoDb connected"))
.catch((err)=>{
    console.error("MongoDb connection error",err);
    process.exit(1);
});
const stockSchema = new mongoose.Schema({
    company: string,
    description:string,
    initial_price :Number,
    price_2002:Number,
    price_2007:Number,
    symbol:String,


});
const Stock = mongoose.model("stock",stockSchema,"stocks");
const watchlistSchema = new mongoose.Schema({
    stockId: { type:mongoose.Schema.Types.ObjectId,ref:"stock"},
    addedAt:{type:Date,default:Date.now},

});
const Watchlist = mongoose.model("Watchlist",watchlistSchema);
app.get("/api/stocks",async(req,res)=>
{
    try{
        const list = await Watchlist.find().populate("stockId");
        res.json(list);

    }catch(error){
        res.status(500).json({error:"Internal Server Error"});
    }

});
app.post("/api/watchlist",async(req,res)=>{
   try{
    const{stockId}=req.body;
    const exists = await Watchlist.findOne({stockId});
    if(exists)return res.json({message:"Already in watchlist"});
    const item = new watchlistSchema({stockId});
    await item.save();
    res.json({message:"Added to watchlist"});

    }catch(error){
        res.status(500).json({error:"Internal server error"});

    }
   }
);