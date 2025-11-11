
var express = require('express');
const { getipbyCorp, fgcat } = require('../servicesv2/getIpbyCorp');
const { whitelistDomain, getWhitelistDomain, WhitelistDomain, doaminlist, deleteWhiteListDomain, addWhiteListDomain } = require('../servicesv2/whitelistDomain');
const { addDeptName, getDept } = require('../servicesv2/DeptSetting');
const { verifyauth } = require('../../middleware')
var router = express.Router();


router.get('/getip/:CorpID', (req, res) => {
  getipbyCorp(req.params.CorpID).then((result) => {
    res.send(result)
  }).catch((err) => {
    res.jsonp(err)
  })
})

router.get('/fgcat', (req, res) => {
  fgcat().then((result) => {
    res.send(result)
  }).catch((err) => {
    res.jsonp(err)
  })
})



router.post('/whitelistDomain', (req, res) => {
  whitelistDomain(req.body).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  })
})

router.post('/doaminlist', (req, res) => {
  doaminlist(req.body.offset, req.body.limit, req.body.sortby, req.body.order).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  })
})

router.get('/getwhitelistDomain', (req, res) => {
  getWhitelistDomain().then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  })
})


// router.post('/deleteWhiteListDomain', (req, res) => {
//   deleteWhiteListDomain(req).then((result) => {
//     res.jsonp(result)
//   }).catch((err) => {
//     res.jsonp(err)
//   })
// })

router.post('/addDeptName', (req, res) => {
  addDeptName(req).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  })
})


router.get('/getDept', (req, res) => {
  getDept().then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  })
})



router.post('/updateDep', (req, res) => {
  updateDep(req).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  })
})


router.post('/addWhiteListDomain', [verifyauth] , (req, res) => {
  addWhiteListDomain(req.body, req.user_name , req.CorpID).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  })
})


router.post('/deleteWhiteListDomain', [verifyauth] , (req, res) => {
  deleteWhiteListDomain(req.body.deleteWhiteList , req.CorpID ).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  })
})

module.exports = router;

