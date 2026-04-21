import mongoose from 'mongoose'

const connectDB = async()=>{
    try {
        const connectionInstance=await mongoose.connect(`${process.env.MONGODB_URL}`)
        console.log('mongodb connected successfully')
    } catch (error) {
        console.log('mongodb connection failed',error);
    }
}

export default connectDB