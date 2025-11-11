
var express = require('express');
const { addDeptName, getDept, updateDept } = require('../servicesv2/DeptSetting');
const { verifyauth } = require('../../middleware');
var router = express.Router();


router.post('/addDeptName',  [verifyauth] , (req, res) => {
  addDeptName(req).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  })
})


router.get('/getDept', [verifyauth] , (req, res) => {
  getDept().then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  })
})



router.post('/updateDep', [verifyauth] , (req, res) => {
  updateDept(req).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  })
})



module.exports = router;

