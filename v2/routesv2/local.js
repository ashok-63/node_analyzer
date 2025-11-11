var express = require('express');
const { verifyauth } = require('../../middleware');
const { local } = require('../servicesv2/local_service');

var router = express.Router();

router.post('/local',[verifyauth], (req, res) => {
  local(req.body.offset, req.body.limit, req.body.sortby, req.body.order,  req.body.startDate , req.body.endDate ,  req.CorpID).then((result) => {
      res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});

module.exports = router;