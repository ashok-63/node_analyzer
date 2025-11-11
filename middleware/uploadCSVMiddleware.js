const multer=require('multer')
const path=require('path')
const fs =  require('fs')


var uploadcsv = multer.diskStorage({
    destination: function (req, file, cb) {
        fs.mkdirSync(path.resolve('uploads'), {
            recursive: true
        });
        cb(null, path.resolve('uploads'));
    },
    filename: function (req, file, cb) {
        let fn = file.originalname.split(path.extname(file.originalname))[0] + '-' + Date.now() + path.extname(file.originalname);
        cb(null, fn);
    }
});

var uploadcsv_api = multer({
    storage: uploadcsv,
    limits: {
        fileSize: 700 * 1024 * 1024
    }
});



// const upload=multer({storage});

const uploadCSVMiddleware=uploadcsv_api.single('file');

module.exports=uploadCSVMiddleware;