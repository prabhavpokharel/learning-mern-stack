const multer = require('multer')
const fs = require('fs') // file system
const path = require('path') // path module helps to work with file and directory paths
const crypto = require('crypto')

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    let dstn = 'public/uploads'
    if(!fs.existsSync(dstn)){
        fs.mkdirSync(dstn, { recursive: true })
    }

    cb(null, dstn)
  },

  filename: function (req, file, cb) {
    // apple.jpeg
    // originalname -> apple.jpeg
    // extname -> .jpeg
    // basename -> apple

    const extname = path.extname(file.originalname)
    const basename = path.basename(file.originalname, extname)

    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    const fullName = basename + '-' + uniqueSuffix + extname

    cb(null, fullName)

    // crypto.randomBytes(16, function (err, raw) {
    //   if (err) return cb(err)
    //   cb(null, file.fieldname + '-' + raw.toString('hex'))
    // })
  }
})

const upload = multer({ 
    storage: storage,
    limits: {
        fileSize: 2 * 1024 * 1024
    }
})

module.exports = upload