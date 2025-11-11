var express = require('express');
var { igonrelist, ignorelistupdate } = require('./igonrefromclient.service.js');
var router = express.Router();

router.get('/igonrelist/:data/:id', (req, res) => {
    igonrelist(req.params.data,req.params.id).then((result) => {
        res.send(result);
    }).catch((err) => {
        res.jsonp(err)
    });
});

router.get('/ignorelistupdate/:data/:id', (req, res) => {
    ignorelistupdate(req.params.data, req.params.id).then((result) => {
        res.send(result);
    }).catch((err) => {
        res.jsonp(err)
    });
});



module.exports = router;
