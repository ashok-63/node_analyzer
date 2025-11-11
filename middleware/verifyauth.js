const jwt = require('jsonwebtoken');
const KEY = require('../services/loginService/jwtHandler').JWT_SECRET_KEY
const { connection } = require("../helper/helperService");

function verifyauth(req, res, next) {
    var acsToken = req.body.Authorization || req.get('Authorization');
    if (acsToken) {
        
        try {
            var decoded = jwt.verify(acsToken, KEY);
            if (decoded) {
                req.CorpID = decoded.data.corpID;
                req.user_name = decoded.data.user_name;
                req.DlrCode = decoded.DlrCode
                req.Ip = decoded.Ip;
                next()
            } else {
                res.status(401).jsonp({ status: 0, message: 'Please login Again!!' });
            }
        } catch (err) {
            res.status(401).jsonp({ status: 0, error: err.code });
        }
    } else {
        res.status(401).jsonp({ status: 0, message: 'Un Authorized access' });
    }


}


module.exports = verifyauth