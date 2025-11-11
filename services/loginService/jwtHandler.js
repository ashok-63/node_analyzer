var jwt = require("jsonwebtoken");
var JWT_SECRET_KEY = "jozLCJ1c2VyX25hbWUiOiJBZG1pbiTTsInVzZXnpavlwZSI6MiwiUm9smaZndUar5hbasasdWUiOiJBZG2";


function genUsrToken(user) {
    return new Promise(function(resolve,reject){
        // let expiresIn = (24*60) - (new Date().getMinutes() + (new Date().getHours()*60));
        var options = {
            // expiresIn: expiresIn+'m'
            // expiresIn: '365d' 
            expiresIn: '1d' 
        };
        jwt.sign(user, JWT_SECRET_KEY, options, function (error, token) {
            console.log("error");
            console.log(error);
            
            if (error) {
                reject({status : false, message : "Something went Wrong, Please try again"});
            } else {
                resolve(token); 
            }
        })
    })
}


function verifyUsrToken(acsTokn) {
    return new Promise(function (resolve, reject) {
        if (acsTokn) {
            return jwt.verify(acsTokn, JWT_SECRET_KEY, function (error, verifyresult) {
                if (error) {
                    reject({status:false, message : 'Session expired.'})
                } else {
                    resolve(verifyresult)
                }
            })
        } else {
            reject({status:false, message : 'Session expired.'})
        }
    })
 }


module.exports = {
    genUsrToken,
    verifyUsrToken,
    JWT_SECRET_KEY
};