const router = require('express').Router()
const { register, verifyUser, resendVerification, forgetPassword, resetPassword } = require('../controllers/userController')

router.post('/register', register)
router.get('/verify/:userId/:token', verifyUser)
router.post('/resendverification', resendVerification)
router.post('/forgetpassword', forgetPassword)
router.post('/resetpassword/:userId/:token', resetPassword)

module.exports = router