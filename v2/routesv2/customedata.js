var express = require('express');
const { customedata } = require('../servicesv2/customedata');
const { verifyauth } = require('../../middleware');
var router = express.Router();


router.post('/customedata', [ verifyauth ] ,  (req, res) => {
  customedata(req.body , req.CorpID ).then((result) => {
      res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});



module.exports = router;
