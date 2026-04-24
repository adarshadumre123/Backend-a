import express from 'express'
import { loginController, signupUser } from '../controllers/authController.js'
import userAuth from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/signup',signupUser)
router.post('/login',userAuth,loginController)

export default router 