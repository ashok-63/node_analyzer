var express = require('express');
const { verifyauth } = require('../../middleware');
const { dnsDomain, dnsdomainadd, getDnsDoamins, deleteDnsIgnoredDomain, dnsdomaincount, updatednsdoamins } = require('../servicesv2/dnsDomain_service');
var router = express.Router();


router.post('/dnsDomain' , [verifyauth], (req, res) => {
    dnsDomain(req.body , req.CorpID).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});

router.post('/dnsdomainadd', [verifyauth], (req, res) => {
    dnsdomainadd(req.body , req.CorpID , req.user_name).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});


router.post('/getdnsdoamins',[verifyauth] ,(req, res) => {
     getDnsDoamins(req.body, req.CorpID).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});

router.post('/updatednsdoamins',[verifyauth] ,(req, res) => {
     updatednsdoamins(req.body , req.CorpID).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});

router.post('/deletednsignoredDomain', [verifyauth] , (req, res) => {
  deleteDnsIgnoredDomain(req.body.deleteDnsDomain , req.CorpID ).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  })
})

router.post('/dnsdomaincount' , [verifyauth], (req, res) => {
    dnsdomaincount(req.body.domain , req.CorpID).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});


module.exports = router;