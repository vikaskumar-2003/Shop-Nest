import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config({quiet:true});

export async function dbConnection() {
  try {
    await mongoose.connect(process.env.MONGO_DB_URL);

    console.log("connect db");
  } catch (error) {
   console.log(error);
   

    console.log("not connected");
    process.exit(1);
  }
}
