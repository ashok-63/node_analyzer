const requestIp = require('request-ip');
const https = require('https');
const { client } = require("../helper/helperService");

function isLabIp(req, res, next) {
    return new Promise(async(resolve, reject) => {
        const clientIp = requestIp.getClientIp(req);
        req.clientIp = clientIp;
        if (req.originalUrl.split('/').filter(i=>i)[0] == "dashboard") {
            var IP = req.clientIp.split(":")[3];
            const customeQuery = `select * from ip_restrictions where Ip_address='${IP}'  LIMIT 100`;
            const customeQueryResult = await client.query({ query: customeQuery, format: 'JSONEachRow' });
            const customeQueriesResult = await customeQueryResult.json();   
            if (customeQueriesResult.length > 0) {
                next();
            }else{
                res.send("Access Denied");        
            }
        } else {
            next()
        }
        
    })
}


module.exports = isLabIp