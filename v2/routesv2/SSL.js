var express = require('express');
const { verifyauth } = require('../../middleware');
const { ssl } = require('../servicesv2/ssl_service');

var router = express.Router();

router.post('/ssl',[verifyauth], (req, res) => {
  ssl(req.body.offset, req.body.limit, req.body.sortby, req.body.order,  req.body.startDate , req.body.endDate ,  req.CorpID).then((result) => {
      res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});

module.exports = router;