import app from "./app.js"
import dotenv from "dotenv";
import connectDB from "./db/index.js"
const result=dotenv.config({
    path:"./.env"
})

const port=process.env.PORT || 3000

connectDB()
 .then(()=>{
app.listen(port,()=>{
console.log(`heloo ${port}`)
})
 })
 .catch((error)=>{
  console.log("db not connected")
 })