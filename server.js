import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())
connectDB() 
const port = process.env.PORT || 3000

app.listen=()=>{
    console.log(`app listening on ${process.env.PORT}`)
}