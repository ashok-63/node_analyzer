const { client, connection, db } = require("../../helper/helperService");
const { comparepasskey, genratepasskey } = require("./hashgenrator");
const { genUsrToken } = require("./jwtHandler");
var jwt = require("jsonwebtoken");


function login(body) {
  return new Promise(function (resolve, reject) {
    var { username, password } = body;
    let getuserquery = "SELECT * FROM users where username = ?";
    db.connection.query(getuserquery, [username], (error, getuserqueryresult) => {
      if (error) {
        console.log("error");
        console.log(error);
        reject({ status: false, message: "User not found." });
      } else {
        if (getuserqueryresult.length > 0) {
          comparepasskey(password, getuserqueryresult[0].hash, getuserqueryresult[0].salt).then(comparepasskeyResult => {
            var datatosend = {
              user_name: getuserqueryresult[0].username,
              corpID: getuserqueryresult[0].corpID,
              id: getuserqueryresult[0].id,
            }
            genUsrToken({ status: true, data: datatosend, message: "Success." }).then(function (params) {
              resolve({ status: true, message: "Success.", token: params })
            }).catch(function (error) {
              resolve(error);
            })
          }).catch(error => {
            console.log(error);
            reject({ status: false, message: "Password is Incorrect." });
          })
        } else {
          reject({ status: false, message: "User not found." });
        }
      }
    })
  })
}

// createUser("rushikeshL" , "npav@123" , "PUN-B158" , 'rushikeshL@npav.net');
function createUser(username, password, corpID, email) {
  return new Promise(async (resolve, reject) => {
    if (password) {
      let passdata = await genratepasskey(password);
      let createuserquery = "INSERT INTO users( username,email,hash, salt,corpID,created_at,isActive) VALUES ( ? , ? ,?,?,?,current_time(),1)";
      db.connection.query(createuserquery, [username, email, passdata.hash, passdata.salt, corpID], (error, createuserqueryResult) => {
        if (error) {
          reject({ status: false, message: "Try after some time!" });
          console.log("error==", error);

        } else {
          if (createuserqueryResult.affectedRows > 0) {
            resolve({ status: true, message: "Success" });
          } else {
            reject({ status: false, message: "Try after some time!" });
          }
        }
      })
    } else {
      reject({ status: false, message: "Password not empty" });
    }
  })
}


function profile(username) {
  return new Promise((resolve, reject) => {
    const sql = `select username, corpID from users where username = '${username}'`;
    db.connection.query(sql,(error, result) => {
      if (error) {
        reject({ status: false, message: "error in database" });
        console.log("error==", error);
      }
      resolve({
        status: true, message: "Success.", result: result
      })
    })
  })
}


//   let passdata = genratepasskey("As749+24kn")
// console.log(passdata);

module.exports = { login, createUser, profile }

