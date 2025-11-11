var express = require('express');
const { login, profile } = require('../../services/loginService/login.service');
const { verifyauth } = require('../../middleware');
var router = express.Router();

router.post('/login', (req, res) => {
  login(req.body).then((result) => {
      res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});

router.post('/getUser', (req, res) => {
  profile(req.body.name).then((result) => {
      res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});


module.exports = router;
