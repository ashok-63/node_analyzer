var express = require('express');
const { fotiuser, fotiuserSettings, webPolicy, deletewebPolicy, webCategory } = require('./fotiuser.service');
const { verifyauth } = require('../../middleware');
const { changewebcat } = require('../fortigateurl/profilename.service');
const { sendMessage } = require('../websocket');
var router = express.Router();

router.get('/pol/:id', [verifyauth], (req, res) => {
  fotiuserSettings(req.params.id, req.CorpID).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});



router.post('/pol', [verifyauth], (req, res) => {
  fotiuser(req.CorpID).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});


router.post('/webPolicy', [verifyauth], (req, res) => {
  webPolicy(req.body.profile, req.CorpID).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});




router.post('/deletewebPolicy', [verifyauth], (req, res) => {
  deletewebPolicy(req.body, req.CorpID).then((result) => {
    try {
      sendMessage(req.CorpID, { url_filt_tbl_id: req.body.url_filt_tbl_id, fw_rc_id: req.body.fw_rc_id, id: req.body.id, domain: req.body.domain, npaction: req.body.npaction, profile: req.body.profile });
    } catch (error) {
      console.log("Error sending WebSocket message:", error);
    }
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});


router.post('/getwebcategory', [verifyauth], (req, res) => {
  webCategory(req.body.offset, req.body.limit, req.body.sortby, req.body.order, req.body.web_filter_mst_id).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});


router.post('/changewebcat',[verifyauth], (req, res) => {
  changewebcat(req.body).then((result) => {
    try {
      sendMessage(req.CorpID, { action: req.body.action, catid: req.body.catid, npaction: req.body.npaction, profile: req.body.profile });
      res.jsonp(result)
    } catch (error) {
      console.log(err);

    }
  }).catch((err) => {
    res.jsonp(err)
  });
});



module.exports = router;
