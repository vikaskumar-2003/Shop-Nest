import dotenv from "dotenv"
dotenv.config({quiet:true})

import express from "express"
import cors from "cors"
import authRoutes from "./routes/auth.route.js"
import productRoutes from "./routes/product.route.js"
import orderRoutes from './routes/order-routes.js'
import { dbConnection } from "./config/db.js"
import analyticsRoutes from "./routes/analytics.route.js"

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.urlencoded({ extended: true }));
app.use(express.json())

app.use("/api/auth", authRoutes)
app.use("/api/products",productRoutes)
app.use("/api/order",orderRoutes)
// app.use("/api/payment",paymentRoutes)
 app.use("/api/analytics",analyticsRoutes)


app.listen(PORT, async(err) => {
    
    if (err) {
       console.log("server is not start");
       
    }
    console.log("server is start");
    await dbConnection()

})


