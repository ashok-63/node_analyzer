var express = require('express');
const { verifyauth } = require('../../middleware');
const { system } = require('../servicesv2/System_service');

var router = express.Router();

router.post('/system',[verifyauth], (req, res) => {
  system(req.body.offset, req.body.limit, req.body.sortby, req.body.order,  req.body.startDate , req.body.endDate ,  req.CorpID).then((result) => {
      res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});

module.exports = router;