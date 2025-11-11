var express = require('express');
const { login, createUser } = require('../../services/loginService/login.service');
var router = express.Router();

router.post('/login', (req, res) => {
  login(req.body).then((result) => {
      res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});


router.post("/createuser", (req, res, next) => {
    createUser(req.body.username, req.body.password,req.body.corpID).then(loginUserResult => {
      res.jsonp(loginUserResult);
    }).catch(error => {
      res.jsonp(error);
    })
 
})




module.exports = router;
