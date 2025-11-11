// var app = require('./routes/externalAPIs');
// var app = require('./routes/web_routes');


var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors')


var app = express();
app.use(cors())

// var login  = require('./routes/login/login')
var login = require('./routes/login/login.js')

var npstatsapi = require('./v2/routesv2/users.js');

var department = require('./v2/routesv2/deptSettings.js');
var policyactions = require('./v2/routesv2/v2routes.js');
var getApprovedDoamins = require('./v2/domainRoutes/getAllowedDomains.route.js')
var Ips = require('./v2/routesv2/Ips.js')
var customedata = require('./v2/routesv2/customedata.js')
var forward = require('./v2/routesv2/forward.js')
var ssl = require('./v2/routesv2/SSL.js')
var waf = require('./v2/routesv2/waf.js')
var local = require('./v2/routesv2/local.js')
var System = require('./v2/routesv2/System.js')
var fortistat = require('./v2/fortigateurl/fortigateurl.route.js')
var policy = require('./v2/policy/policy.route.js')
var nplog = require('./v2/nplog/nploag.service.js')
var searchfilter = require('./v2/nplog/searchfilter.service.js')
var session_lockunlock = require('./v2/routesv2/sessionlockunlock.js')
var shutdownsession = require('./v2/routesv2/shutdownsession.js')
var dnsDomain = require('./v2/routesv2/dnsDomain.js')
var fotiuser = require('./v2/fotiusers/fotiuser.route.js')
var search = require('./v2/search/search.route.js')
var igonrefromclient = require('./v2/igonrefromclient/igonrefromclient.route.js')
var syslog = require('./services/syslog/syslog.service.js');
var destinationstats = require('./v2/dashboard/destinationstats.router.js');
var hwinfo = require('./v2/nplog/hwinfo.service.js');
var diskMasterInfo = require('./v2/nplog/diskMasterInfo.js');


// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(logger('dev'));
app.use(express.json({ limit: '100mb' }));
app.use(express.text({ limit: '100mb' }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.resolve('public')));

app.use(function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS, POST, PUT");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
  // res.header("Accept=text/plain;charset=UTF-8");
  next();
});

app.use('/user', login);

var npstatsweb = require('./routes/npstats_web_routes/npavstats.routes');
// const { conLog } = require('../../services/service_web/con-log.service.js');
const { conLog } = require('./services/service_web/con-log.service.js');

app.use('/npstats/web/', npstatsweb)
app.use('/npstats/web/v2/', npstatsapi)
app.use('/npstats/api/', policyactions)
app.use('/npstats/web/v2/dept', department)
app.use('/npstats/web/v2/domains', getApprovedDoamins);
app.use('/npstats/web/v2/customedata', customedata);
app.use('/npstats/web/v2/ips/', Ips)
app.use('/npstats/web/v2/forward', forward)
app.use('/npstats/web/v2/ssl', ssl)
app.use('/npstats/web/v2/waf', waf)
app.use('/npstats/web/v2/local', local)
app.use('/npstats/web/v2/system', System)
app.use('/npstats/web/v2/webfilter', fortistat)
app.use('/npstats/web/v2/policysettings/', policy)
app.use('/nplog', nplog)
app.use('/searchfilter', searchfilter)
app.use('/npstats/web/v2/session_lockunlock', session_lockunlock)
app.use('/npstats/web/v2/shutdownsession', shutdownsession)
app.use('/npstats/web/v2/dnsDomain', dnsDomain)
app.use('/npstats/web/v2/search', search)
app.use('/fotiuser', fotiuser)
app.use('/npstats/web/v2/client', igonrefromclient)
app.use('/syslog', syslog)
app.use('/dash', destinationstats)
app.use('/hwinfo', hwinfo)
app.use('/diskMasterInfo', diskMasterInfo)


app.use('/assets', express.static(path.resolve('uploads')));
app.use("/api-docs", express.static(path.resolve('apidoc')));


// app.use(express.static(path.resolve('build/npanalyzer/browser')));
// app.get('/*' , (req, res) => {
//   res.sendFile(path.resolve('build/npanalyzer/browser/index.html'));
// });


// Serve static files from the Angular app's build folder inside the executable
app.use(express.static(path.join(__dirname, 'build/npanalyzer/browser')));

// Catch all other routes and serve the Angular index.html (client-side routing)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'build/npanalyzer/browser/index.html'));
});



app.use(function (req, res, next) {
  next(createError(404));
});

app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;

