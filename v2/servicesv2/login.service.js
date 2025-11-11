const { client, connection } = require("../../helper/helperService");
const { comparepasskey, genratepasskey } = require("./hashgenrator");
const { genUsrToken } = require("./jwtHandler");
var jwt = require("jsonwebtoken");



function login(body) {
    console.log("body");
    console.log(body);

    return new Promise(function (resolve, reject) {


    })
}


module.exports = { login }

