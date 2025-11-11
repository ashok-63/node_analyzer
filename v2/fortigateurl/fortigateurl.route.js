var express = require('express');
const { foritiData } = require('./fortigateurl.service');
const { webcat } = require('./webcat.service.js');
const { profilename } = require('./profilename.service.js');
var router = express.Router();

router.post('/urlfilter', (req, res) => {
    foritiData(req.body).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});

router.post('/webcategory', (req, res) => {
    webcat(req.body).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});


router.post('/profilename', (req, res) => {
    profilename(req.body).then((result) => {
        res.jsonp(result)
    }).catch((err) => {
        res.jsonp(err)
    });
});


module.exports = router;
