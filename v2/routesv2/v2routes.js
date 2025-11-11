
var express = require('express');
const { policyactions } = require('../servicesv2/policyaction');
const { verifyauth } = require('../../middleware');
var router = express.Router();


router.post('/policyactions',[verifyauth],(req, res) => {
  policyactions(req.body, req.CorpID , req.user_name).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  })
})

module.exports = router;

