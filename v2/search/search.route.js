var express = require('express');
const { search, searchDns, searchForwards, searchIps, searchAppctrl, searchSSL, searchWaf, searchLocal } = require('./search.service');
const { verifyauth } = require('../../middleware');
var router = express.Router();

router.post('/search', verifyauth, (req, res) => {
search(req.body , req.CorpID).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});


router.post('/searchDns', verifyauth, (req, res) => {
searchDns(req.body , req.CorpID).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});

router.post('/searchForwards', verifyauth, (req, res) => {
searchForwards(req.body , req.CorpID).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});

router.post('/searchIps', verifyauth, (req, res) => {
searchIps(req.body , req.CorpID).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});

router.post('/searchAppctrl', verifyauth, (req, res) => {
searchAppctrl(req.body , req.CorpID).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});

router.post('/searchSSL', verifyauth, (req, res) => {
searchSSL(req.body , req.CorpID).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});

router.post('/searchWaf', verifyauth, (req, res) => {
searchWaf(req.body , req.CorpID).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});

router.post('/searchLocal', verifyauth, (req, res) => {
searchLocal(req.body , req.CorpID).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});
module.exports = router;
