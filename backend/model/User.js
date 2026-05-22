import mongoose, { Mongoose } from "mongoose";

const userSchema = new mongoose.Schema({
    
    name: {
        type: String,
        required:true
    },
    email: {
        type: String,
        required: true,
        unique:[true,"This email is already exist "]
    },
    password: {
        type: String,
        required:true
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default:'user'
    },
    verified: {
        type: Boolean,
        default:false
    }

})

export const User=mongoose.model("User",userSchema)