var express = require('express');

const { dlpLogWeb } = require('../../services/npstats_web_service/dlp_logs_service');
const { apconv } = require('../../services/npstats_web_service/apconv_service');
const { parentChild } = require('../../services/npstats_web_service/parentChild_sevice');
const { phase3 } = require('../../services/npstats_web_service/phase3.service.npstats');
const { phase4_v2 } = require('../../services/npstats_web_service/phase4_v2.sevice.stats');
const { webfilters } = require('../../services/npstats_web_service/webfilters.service.stats');
const { verifyauth } = require('../../middleware');
const { ips, IpTracker, getip, getipv2, getipv2web } = require('../../services/npstats_web_service/ips.sevice');
const { dns } = require('../../services/npstats_web_service/dns.service');
const uploadCSVMiddleware = require('../../middleware/uploadCSVMiddleware');
const { webv2 } = require('../../services/npstats_web_service/webv2_service.js');
var router = express.Router();

router.post('/dlpLogWeb', (req, res) => {
  dlpLogWeb(req.body.offset, req.body.limit, req.body.sortby, req.body.order).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});


// apconv //
router.post('/apconv', (req, res) => {
  apconv(req.body.offset, req.body.limit, req.body.sortby, req.body.order, req.CorpID, req.body.startDate, req.body.endDate).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});


// apconv2 //

router.post('/webv2', [verifyauth], (req, res) => {
  webv2(req.body.offset, req.body.limit, req.body.sortby, req.body.order, req.CorpID, req.body.startDate, req.body.endDate, req.body.filterData).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});

router.post('/parentChild', (req, res) => {
  parentChild(req.body.offset, req.body.limit, req.body.sortby, req.body.order).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});


router.post('/unknownchrmd5hash', (req, res) => {
  phase3(req.body.offset, req.body.limit, req.body.sortby, req.body.order).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});


router.post('/phase4_v2', (req, res) => {
  phase4_v2(req.body.offset, req.body.limit, req.body.sortby, req.body.order).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});

router.post('/webfilters', (req, res) => {
  webfilters(req.body.offset, req.body.limit, req.body.sortby, req.body.order).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});

router.post('/ips', [verifyauth], (req, res) => {
  ips(req.body.offset, req.body.limit, req.body.sortby, req.body.order, req.CorpID).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});

router.post('/dns', [verifyauth], (req, res) => {
  dns(req.body.offset, req.body.limit, req.body.sortby, req.body.order, req.CorpID, req.body.startDate, req.body.endDate, req.body.filterData).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  });
});

router.post('/upload', [uploadCSVMiddleware], (req, res) => {
  IpTracker(req).then((result) => {
    res.jsonp(result)
  }).catch((err) => {
    res.jsonp(err)
  })
})

router.get('/getip', (req, res) => {
  getip().then((result) => {
    res.send(result)
  }).catch((err) => {
    res.jsonp(err)
  })
})

router.get('/getipv2', (req, res) => {
  getipv2().then((result) => {
    res.send(result)
  }).catch((err) => {
    res.jsonp(err)
  })
})

router.post('/getipv2web', (req, res) => {
  getipv2web(req.body.offset, req.body.limit, req.body.sortby, req.body.order).then((result) => {
    res.send(result)
  }).catch((err) => {
    res.jsonp(err)
  })
})


module.exports = router;
