import User from '../models/userModels.js'
import bcrypt from 'bcryptjs'


export const signupUser=async(req,res)=>{
    try {
        const{name,email,password}=req.body;
        if(!name || !email || !password){
            return res.status(400).json({
                success:false,
                message:"all fields are required"
            })
        }
        const existingUser = await User.findOne({ email })
        if(existingUser){
            return res.status(400).json({
                success:false,
                message:'user already exists',
            })
        }
        const hashedPassword = await bcrypt.hash(password,10)

        const user = await User.create({
            name,
            email,
            password:hashedPassword
        })

        res.status(201).json({
            success:true,
            message:'user registered successfully',
            user
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:'server error',
            error
        })
    }
}