import { User } from "../model/User.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import sendMail from "../utils/sendEmail.js";


const generateToken = (id) => {
    return jwt.sign({id},process.env.JWT_SECRET,{expiresIn:"30d"})
}

export const register = async(req, res) => {
  
    try {
        
        const { name, email, password } = req.body
        
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message:"Enter all valid inputs"
            })


        }

        const existingUser=await User.findOne({email})

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message:"User already exist"
            })
        }

        const hashPassword = await bcrypt.hash(password, 10)
        
       

        const newUser=new User({name,email,password:hashPassword})
        await newUser.save()

        if (newUser) {
            const otp = Math.floor(100000 + Math.random(900000)).toString()
            
            const message=`welcome to ShopNest ${name} thank you for registering with us we are excited to have you as part of our community to complete your registration please use the following one-time password otd`
            await sendMail(email, 'Welcome to shopNest-Your otp for registration',message)
           
            res.status(201).json({
               success: true,
                message: message,
                _id: newUser._id,
                email: newUser.email,
                role: newUser.role,
                token:generateToken(newUser._id)
            })
            

        }

        else {
            res.status(201).json({
                message:'INvalid user data'
            })
        }

      

    } catch (error) {
        console.log(error);
        
        res.status(500).json({
            success: false,
            message:error.message
        })
        
    }


}

export const login = async(req, res) => {
    
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message:"enter all filed"
            })
        }
      
        const user = await User.findOne({ email })
        
        if (!user) {
            return res.status(400).json({
                success: false,
                message:"User is not created"
            })
        }

        const isMatch=await bcrypt.compare(password,user.password)
       
        if (!isMatch){
            return res.status(400).json({
                success: false,
                message:"Incorrect password"
            })
        }

        res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token:generateToken(user._id)

        })
        


    } catch (error) {
        
        res.status(500).json({
            success: false,
            message:error.message
       })
       

    }


}

export const getUser = async (req,res) => {
    try {

        const users=await User.find({}).select('-password')
        res.status(200).json({
            success: true,
            users
        })

    } catch (error) {
        res.status(500).json({
            message:"Server error"
        })
    }
}


export const logout = (req, res) => {
    
}