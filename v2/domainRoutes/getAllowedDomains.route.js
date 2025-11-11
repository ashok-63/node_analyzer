var express = require('express');
const { ignoredomians, domaincount } = require('../domainService/blockDomains.service');
const { getApprovedDoamins, updatewebfilterdoamins } = require('../domainService/getAllowedDoians.service');
const { verifyauth } = require('../../middleware');
var router = express.Router();

router.post('/getapprovedoamins',[verifyauth] ,(req, res) => {
     getApprovedDoamins(req.body, req.CorpID).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});

router.post('/ignoredomians' , [verifyauth], (req, res) => {
    ignoredomians(req.body , req.CorpID).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});

router.post('/domaincount' , [verifyauth], (req, res) => {
    domaincount(req.body.domain , req.CorpID).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});

router.post('/updatewebfilterdoamins',[verifyauth] ,(req, res) => {
     updatewebfilterdoamins(req.body).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});

module.exports = router;
