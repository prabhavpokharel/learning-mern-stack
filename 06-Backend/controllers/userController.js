const UserModel = require('../models/userModel')
const TokenModel = require('../models/tokenModel')
const bcrypt = require('bcrypt')

const crypto = require('crypto')
const emailSender = require('../utils/emailSender')

// Register User
exports.register = async (req, res) => {
    const { username, email, password } = req.body

    // check if username is available
    let userToRegister = await UserModel.findOne({username})

    if(userToRegister){
        return res.status(400).json({error: "Username not available"})
    }

    // check if email is already registered
    userToRegister = await UserModel.findOne({email})
    if(userToRegister){
        return res.status(400).json({error: "Email already registered"})
    }

    // encrypt password
    const salt = await bcrypt.genSalt(10)
    console.log(salt)
    const hashedPassword = await bcrypt.hash(password, salt)

    // add user to database
    userToRegister = await UserModel.create({
        username,
        email,
        password: hashedPassword
    })
    if(!userToRegister){
        return res.status(400).json({error: "Something went wrong"})
    }

    // create token for verification
    const token = await TokenModel.create({
        user: userToRegister._id,
        token: crypto.randomBytes(24).toString('hex')
    })
    if(!token){
        return res.status(400).json({ error: "Something went wrong" })
    }

    // send token in email
    await emailSender({
        from: process.env.SMTP_USER,
        to: email,
        subject: "VERIFICATION EMAIL",
        text: `Please verify your email: ${process.env.BASE_URL}/api/user/verify/${userToRegister._id}/${token.token}`,
        html: `<a href="${process.env.BASE_URL}/api/user/verify/${userToRegister._id}/${token.token}">Click here to verify your email</a>`
    })

    // send message to user
    res.send({
        message: "User registered successfully. Please check your email for verification link.",
        user: userToRegister
    })
}