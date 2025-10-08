
import dotenv from "dotenv";
dotenv.config();

import cookieParser  from "cookie-parser";
import express from "express";
import mongoose from "mongoose";
import cors from "cors"
import userRoutes from "./Routes/userRoutes.js"
import datasRoutes from "./Routes/Datas.js"


const app = express();
app.use(cookieParser())
app.use(cors({
    origin  : process.env.FRONTEND_LINK ,
    credentials : true
}) )
app.use(express.json({limit : "40kb"}))
app.use(express.urlencoded({limit: "40kb" , extended : true}));

const PORT = process.env.Port || 8000
const Mongo_URL = process.env.MONGO_URL ; 

app.use("/api/v1/user",userRoutes); 
app.use("/api/v1/data",datasRoutes); 

app.get("/Home" , (req ,res)=> {
  return res.json({"hello": "world"})
})









mongoose.connect( Mongo_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected ✅'))
.catch((err) => console.error('MongoDB connection error ❌', err));

app.listen(PORT , ()=> {
     console.log("the server is listening at PORT : " + PORT )
})

