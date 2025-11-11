var express = require('express');
const { verifyauth } = require('../../middleware');
const { session_lockunlock } = require('../servicesv2/session_lockunlock_service');

var router = express.Router();

router.post('/session_lockunlock',[verifyauth], (req, res) => {
  session_lockunlock(req.body.offset, req.body.limit, req.body.sortby, req.body.order,  req.body.startDate , req.body.endDate ,  req.CorpID).then((result) => {
      res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});

module.exports = router;