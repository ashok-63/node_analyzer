var express = require('express');
const { verifyauth } = require('../../middleware');
const { destinationstats, destinationsDetails, trafficByTime, sourcestats, webtopdomain, dnstopdomain, webfilterallowedurl, webfilterblockedurl, topforwardapps, topforwardappcat } = require('./getDestinationTabledata');
const { portoDetails } = require('./protoDetails');
var router = express.Router();


router.post('/destinationstats', verifyauth, (req, res) => {
destinationstats(req.CorpID, req.body.startDate  , req.body.endDate).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});

router.get('/webtopdomain', verifyauth, (req, res) => {
webtopdomain(req.CorpID).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});

router.get('/dnstopdomain', verifyauth, (req, res) => {
dnstopdomain(req.CorpID).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});

router.post('/sourcestats', verifyauth, (req, res) => {
sourcestats(req.CorpID, req.body.startDate,req.body.endDate).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});


router.post('/webfilterallowedurl', verifyauth, (req, res) => {
webfilterallowedurl(req.CorpID,req.body.startDate,req.body.endDate).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});

router.post('/webfilterblockedurl', verifyauth, (req, res) => {
webfilterblockedurl(req.CorpID,req.body.startDate,req.body.endDate).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});

router.post('/topforwardapps', verifyauth, (req, res) => {
topforwardapps(req.CorpID,req.body.startDate,req.body.endDate).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});

router.post('/topforwardappcat', verifyauth, (req, res) => {
topforwardappcat(req.CorpID,req.body.startDate,req.body.endDate).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});

router.get('/destinationsdetails/:id', verifyauth, (req, res) => {
    destinationsDetails(req.CorpID , req.params.id).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});



router.post('/traffic/:id', verifyauth, (req, res) => {
    trafficByTime(req.CorpID , req.params.id,req.body.startDate,req.body.endDate).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});



router.get('/porto/:id', verifyauth, (req, res) => {
    portoDetails(req.CorpID , req.params.id).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});
module.exports = router;
