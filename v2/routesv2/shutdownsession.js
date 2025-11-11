var express = require('express');
const { verifyauth } = require('../../middleware');
const { shutdownsession } = require('../servicesv2/shutdownsession_service');

var router = express.Router();

router.post('/shutdownsession',[verifyauth], (req, res) => {
  shutdownsession(req.body.offset, req.body.limit, req.body.sortby, req.body.order,  req.body.startDate , req.body.endDate ,  req.CorpID).then((result) => {
      res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});

module.exports = router;