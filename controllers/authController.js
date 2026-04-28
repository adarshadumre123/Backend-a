import User from '../models/userModels.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export const signupUser = async (req, res) => {
  try {
    const { firstName,lastName, email, password ,confirmPassword} = req.body

    // Validate fields
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      })
    }

    // Check existing user
    const existingUser = await User.findOne({ email })

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists"
      })
    }
     
    if(confirmPassword!==password){
      return res.status(400).json({ message: 'Passwords do not match' });

    }
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user
    const user = await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword
    })

    // Create JWT token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    )

    // Remove password before response
    user.password = undefined

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user,
      token
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    })
  }
}

export const loginController = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        // Check user
        const existingUser = await User.findOne({ email });

        if (!existingUser) {
            return res.status(401).json({
                success: false,
                message: 'User is not registered'
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, existingUser.password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Password did not match'
            });
        }

        // // Create token (you forgot this in login)
        // const token = jwt.sign(
        //     { userId: existingUser._id },
        //     process.env.JWT_SECRET,
        //     { expiresIn: '1d' }
        // );

        // Remove password
        existingUser.password = undefined;

        return res.status(200).json({
            success: true,
            message: 'Login successful',
            user: existingUser,
            // token
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
};