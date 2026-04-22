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

export const loginController=async()=>{
    const {email,password}=req.body;
    if(!email || !password){
        return res.status(400).json({
            success:false,
            message:'all fields are required'
        })
    }
    const existingUser = await User.findOne({email})
    if(!user){
       return res.status(401).json({
            message:'user is not registered'
        })  
    }
    const isMatch = await bcrypt.compare(password,existingUser.password)
    if(!isMatch){
        return res.status(401).json({
            message:'password didnot match'
        })  
    }
    const user=user.create({
        name,
        password
    })
return res.status(200).json({
            message:'login successfully',
            user
        })  
    
}