var express = require('express');
const { verifyauth } = require('../../middleware');
const { forward } = require('../servicesv2/forward_service');
const { forwardTopDestIp, getDestIP, addgoodip, deleteip, forwardSrcipCount, forwardDstipCount } = require('../servicesv2/forward_TopdestIp_service');
const { getgoodip } = require('../servicesv2/getgoodDestip_service');

var router = express.Router();

router.post('/forward',[verifyauth], (req, res) => {
forward(req.body.offset, req.body.limit, req.body.sortby, req.body.order , req.CorpID , req.body.startDate , req.body.endDate,req.body.filterData).then((result) => {
      res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});


router.post('/forwardTopDestIp',[verifyauth], (req, res) => {
forwardTopDestIp(req.body.offset, req.body.limit, req.body.sortby, req.body.order, req.CorpID, req.body.startDate ,req.body.endDate).then((result) => {
      res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
})


router.get('/tophits/:dstip',[verifyauth], (req, res) => {
getDestIP(req.params).then((result) => {
      res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
})



router.post('/addgoodip',[verifyauth], (req, res) => {
addgoodip(req.body).then((result) => {
      res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
})


router.post('/getgoodip',[verifyauth], (req, res) => {
getgoodip(req.body.offset, req.body.limit, req.body.sortby, req.body.order , req.CorpID , req.body.startDate  , req.body.endDate).then((result) => {
      res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
})


router.post('/deleteip',[verifyauth], (req, res) => {
deleteip(req.body).then((result) => {
      res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
})



router.post('/forwardSrcipCount',[verifyauth], (req, res) => {
forwardSrcipCount(req.body.offset, req.body.limit, req.body.sortby, req.body.order ,req.body.startDate , req.body.endDate,req.CorpID,req.body.filterData).then((result) => {
      res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
})

router.post('/forwardDstipCount',[verifyauth], (req, res) => {
forwardDstipCount(req.body.dstoffset, req.body.dstlimit, req.body.dstsortby, req.body.dstorder ,req.body.srcip,req.body.startDate , req.body.endDate,req.CorpID,req.body.filterData).then((result) => {
      res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
})



module.exports = router;