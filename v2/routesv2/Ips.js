var express = require('express');
const { ips } = require("../servicesv2/Ips_service");
const { verifyauth } = require('../../middleware');

var router = express.Router();

router.post('/ips',[verifyauth], (req, res) => {
  ips(req.body.offset, req.body.limit, req.body.sortby, req.body.order,  req.body.startDate , req.body.endDate ,  req.CorpID).then((result) => {
      res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});

module.exports = router;