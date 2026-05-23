import dotenv from "dotenv"
dotenv.config({quiet:true})

import express from "express"
import cors from "cors"
import authRoutes from "./routes/auth.route.js"

import { dbConnection } from "./config/db.js"

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.use("/api/auth", authRoutes)
app.use("/api/products")
app.use("/api/order")
app.use("/api/payment")
app.use("/api/analytics")


app.listen(PORT, async(err) => {
    
    if (err) {
       console.log("server is not start");
       
    }
    console.log("server is start");
    await dbConnection()

})


