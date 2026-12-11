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
        userId: userToRegister._id,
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

// Verify user
exports.verifyUser = async (req, res) => {
    // verify token if valid or not
    const token = await TokenModel.findOne({ token: req.params.token })
    if(!token){
        return res.status(400).json({error: "Invalid token or token may have expired."})
    }

    // verify the user
    if(token.userId != req.params.userId){
        return res.status(400).json({error:"Token and user did not match."})
    }

    // find user, check if the user is already verified
    let userToVerify = await UserModel.findById(req.params.userId)
    if(!userToVerify){
        return res.status(400).json({error: "user not found"})
    }

    if(userToVerify.isVerified){
        return res.status(400).json({error: "User is already verified. "})
    }

    // verify user
    userToVerify.isVerified = true
    userToVerify = await userToVerify.save()

    if(!userToVerify){
        return res.status(400).json({error: "Failed to verify. Try again later."})
    }

    // send message to user
    res.send({message: "User verified successfully."})
}

// Resend verification link
exports.resendVerification = async (req, res) => {
    // check if email is registered or not
    let user = await UserModel.findOne({email: req.body.email})
    if(!user){
        return res.status(400).json({error: "Email not registered."})
    }

    // check if user is already verified
    if(user.isVerified){
        return res.status(400).json({error: "User already verified."})
    }

    // generate token
    const token = await TokenModel.create({
        userId: user._id,
        token: crypto.randomBytes(24).toString('hex')
    })
    if(!token){
        return res.status(400).json({ error: "Something went wrong." })
    }

    // send token in email
    emailSender({
        from: 'noreply@something.com',
        to: email,
        subject: "VERIFICATION EMAIL",
        text: 'Please verify your email by clicking on the following link: ' + `${process.env.BASE_URL}/api/user/verify/${user._id}/${token.token}`,
        html: `<a href="${process.env.BASE_URL}/api/user/verify/${user._id}/${token.token}">Click here to verify your email</a>`
    })

    // send message to user
    res.send({ message: "Verification link has been sent to your email." })
}

// Forget password
exports.forgetPassword = async (req, res) => {
    // check if email is registered or not
    let user = await UserModel.findOne({ email: req.body.email })
    if(!user){
        return res.status(400).json({ error: "Email not registered." })
    }

    // generate password reset token
    const token = await TokenModel.create({
        userId: user._id,
        token: crypto.randomBytes(24).toString('hex')
    })
    if(!token){
        return res.status(400).json({ error: "Something went wrong." })
    }

    // send token/password reset link in email
    emailSender({
        from: 'noreply@something.com',
        to: user.email,
        subject: "PASSWORD RESET EMAIL",
        text: 'Please reset your password by clicking on the following link: ' + `${process.env.BASE_URL}/api/user/resetpassword/${user._id}/${token.token}`,
        html: `<a href="${process.env.BASE_URL}/api/user/resetpassword/${user._id}/${token.token}">Click here to reset your password</a>`
    })

    // send message to user
    res.send({ message: "Password reset link has been sent to your email." })
}

// Reset password
exports.resetPassword = async (req, res) => {
    // verify token if valid or not
    const token = await TokenModel.findOne({ token: req.params.token })
    if(!token){
        return res.status(400).json({error: "Invalid token or token may have expired."})
    }

    // verify the user
    if(token.userId != req.params.userId){
        return res.status(400).json({error:"Token and user did not match."})
    }

    // find user
    let user = await UserModel.findById(req.params.userId)
    if(!user){
        return res.status(400).json({error: "user not found"})
    }

    // reset password
    const salt = await bcrypt.genSalt(10)
    user.password = await bcrypt.hash(req.body.password, salt)
    user.isVerified = await user.save()

    if(!user){
        return res.status(400).json({error: "Failed to verify. Try again later."})
    }

    // send message to user
    res.send({message: "Password changed successfully."})
}