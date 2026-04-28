import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import productRoutes from './routes/productRoutes.js'
dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())
connectDB() 
const port = process.env.PORT || 3000

app.use('/api/v1/user',authRoutes)
app.use('/api/v1/product',productRoutes)

app.listen(port, () => {
    console.log(`App listening on port ${port}`);
});