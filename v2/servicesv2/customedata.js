
const { client } = require("../../helper/helperService");

function customedata(body, CorpID) {
    return new Promise(async (resolve, reject) => {
        const tableMap = {
            "webfilter": "webv2",
            "dns": "dnsv2",
            "ips": "ips",
            "ssl": "ssl",
            "appcon": "appctrl",
            "forward": "forward",
            "waf": "waf",
            "local": "local",
            "system" : "system"
        };
        const tableName = tableMap[body.department];
        let sql = `SELECT ${body.query.join(', ')} FROM ${tableName} `;
        try {
            if (CorpID && CorpID != ' ') {
                sql += `where corp_id ='${CorpID}'`
            }
            sql +=` ORDER BY ${body.query.join(', ')} limit 1000`
            const result = await client.query({ query: sql, format: 'JSONEachRow' });
            const data = await result.json();
            resolve({
                status: true,
                msg: "success",
                result: data,
            });
        } catch (error) {
            resolve({
                status: false,
                msg: "error",
                result: error
            });
        }
    });
}

module.exports = { customedata }