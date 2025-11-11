var express = require('express');
const { policysettings } = require('./policy.service');
const { verifyauth } = require('../../middleware');
const { sendMessage } = require('../websocket');

var router = express.Router();

router.post('/policy', verifyauth, (req, res) => {
    policysettings(req.body, req.CorpID , req.user_name).then((result) => {
        try {
            sendMessage(req.CorpID, { profile: req.body.policy, domain: req.body.userDomain, action: req.body.action, type: req.body.type, status: req.body.status, npaction: req.body.npaction, policy_id: result.pol_id, url_filt_tbl_id: result.url_filt_tbl_id });
        } catch (error) {
            console.log("Error sending WebSocket message:", error);
        }
        res.jsonp(result);
    }).catch((err) => {
        res.jsonp(err)
    });
});

module.exports = router;
