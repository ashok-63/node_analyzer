var express = require('express');
const { verifyauth } = require('../../middleware');
const { waf } = require('../servicesv2/waf_service');

var router = express.Router();

router.post('/waf',[verifyauth], (req, res) => {
  waf(req.body.offset, req.body.limit, req.body.sortby, req.body.order,  req.body.startDate , req.body.endDate ,  req.CorpID).then((result) => {
      res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});

module.exports = router;