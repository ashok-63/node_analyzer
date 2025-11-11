const { client } = require("../../helper/helperService");

async function search(input, CorpID) {
    var sql = ''
    if (input.query) {
        var searchTerm = String(input.query || '').replace(/'/g, "''");
        sql = `SELECT * FROM webv2  WHERE arrayExists(x -> position(x, '${searchTerm}') > 0, [
            CAST(devname AS String), CAST(devid AS String), CAST(eventtime AS String), CAST(tz AS String), CAST(logid AS String), CAST(type AS String), CAST(subtype AS String), 
            CAST(eventtype AS String), CAST(level AS String), CAST(vd AS String), CAST(policyid AS String), CAST(poluuid AS String), CAST(policytype AS String), 
            CAST(sessionid AS String), CAST(srcip AS String), CAST(srcport AS String), CAST(srccountry AS String),  CAST(srcintf AS String), CAST(srcintfrole AS String),
             CAST(srcuuid AS String), CAST(dstip AS String), CAST(dstport AS String), CAST(dstcountry AS String), CAST(dstintf AS String), CAST(dstintfrole AS String), 
             CAST(dstuuid AS String), CAST(proto AS String), CAST(service AS String), CAST(hostname AS String), CAST(profile AS String), CAST(action AS String),
              CAST(reqtype AS String), CAST(url AS String), CAST(sentbyte AS String), CAST(rcvdbyte AS String), CAST(direction AS String), 
              CAST(msg AS String), CAST(ratemethod AS String), CAST(cat AS String), CAST(computername AS String), CAST(macid AS String), CAST(corp_id AS String),
               CAST(category_name AS String)]) `;
        if (CorpID && CorpID != ' ') {
            sql += ` AND  corp_id = '${CorpID}'`
        }
        sql += ` limit 100`
    } else {
        searchTerm = String(input.domian || '').replace(/'/g, "''");
        sql = `select * from webv2  WHERE hostname='${searchTerm}' `
        if (CorpID && CorpID != ' ') {
            sql += ` AND  corp_id = '${CorpID}'`
        }
        sql += ` order by datetime desc limit 1000`
    }

    try {
        const result = await client.query({ query: sql, format: 'JSONEachRow' });
        const rows = await result.json();
        return {
            status: true,
            msg: "success",
            totalLength: rows.length,
            result: rows
        };
    } catch (error) {
        console.error('Query failed:', error);
        return {
            status: false,
            msg: "error",
            result: error.message || error
        };
    }
}

async function searchDns(input, CorpID) {
    var sql = ''
    if (input.query) {
        var searchTerm = String(input.query || '').replace(/'/g, "''");
        sql = `SELECT * FROM dnsv2 WHERE arrayExists(x -> position(x, '${searchTerm}') > 0, [
         CAST(datetime AS String), CAST(devname AS String), CAST(devid AS String), CAST(eventtime AS String), CAST(tz AS String), CAST(logid AS String),
          CAST(type AS String), CAST(subtype AS String), CAST(eventtype AS String), CAST(level AS String),CAST(vd AS String), CAST(policyid AS String),
           CAST(poluuid AS String), CAST(policytype AS String), CAST(sessionid AS String), CAST(srcip AS String), CAST(srcport AS String), CAST(srccountry AS String),
            CAST(srcintf AS String),CAST(srcintfrole AS String), CAST(srcuuid AS String), CAST(dstip AS String), CAST(dstport AS String), CAST(dstcountry AS String),
             CAST(dstintf AS String), CAST(dstintfrole AS String), CAST(dstuuid AS String),CAST(proto AS String), CAST(profile AS String), CAST(srcmac AS String),
              CAST(xid AS String), CAST(qname AS String), CAST(qtype AS String), CAST(qtypeval AS String), CAST(qclass AS String),
             CAST(computername AS String),CAST(macid AS String),CAST(corp_id AS String),CAST(created_at AS String)
])
`;
        if (CorpID && CorpID != ' ') {
            sql += ` AND  corp_id = '${CorpID}'`
        }
        sql += ` limit 1000`
    } else {
        searchTerm = String(input.domian || '').replace(/'/g, "''");
        sql = `select * from dnsv2  WHERE qname='${searchTerm}' `
        if (CorpID && CorpID != ' ') {
            sql += ` AND  corp_id = '${CorpID}'`
        }
        sql += ` order by datetime desc limit 1000`
    }

    try {
        const result = await client.query({ query: sql, format: 'JSONEachRow' });
        const rows = await result.json();
        return {
            status: true,
            msg: "success",
            totalLength: rows.length,
            result: rows
        };
    } catch (error) {
        console.error('Query failed:', error);
        return {
            status: false,
            msg: "error",
            result: error.message || error
        };
    }
}


async function searchForwards(input, CorpID) {
    var sql = ''
    if (input.query) {
        var searchTerm = String(input.query || '').replace(/'/g, "''");
        sql = `SELECT * FROM forward  WHERE arrayExists(x -> position(x, '${searchTerm}') > 0, [
                CAST(datetime AS String), CAST(devname AS String), CAST(devid AS String), CAST(eventtime AS String), CAST(tz AS String), 
                CAST(logid AS String), CAST(type AS String), CAST(subtype AS String), CAST(level AS String), CAST(vd AS String),
                CAST(srcip AS String), CAST(srcname AS String), CAST(srcport AS String), CAST(srcintf AS String), CAST(srcintfrole AS String),
                CAST(dstip AS String), CAST(dstport AS String), CAST(dstintf AS String), CAST(dstintfrole AS String), CAST(srcuuid AS String), 
                CAST(dstuuid AS String), CAST(srccountry AS String), CAST(dstcountry AS String), CAST(sessionid AS String), CAST(proto AS String), 
                CAST(action AS String), CAST(policyid AS String), CAST(policytype AS String), CAST(poluuid AS String), CAST(policyname AS String),
                CAST(service AS String), CAST(trandisp AS String), CAST(transip AS String), CAST(transport AS String), CAST(appid AS String),
                CAST(app AS String), CAST(appcat AS String), CAST(apprisk AS String), CAST(applist AS String), CAST(duration AS String),
                CAST(sentbyte AS String), CAST(rcvdbyte AS String), CAST(sentpkt AS String), CAST(rcvdpkt AS String), CAST(vwlid AS String), 
                CAST(wanin AS String), CAST(wanout AS String), CAST(lanin AS String), CAST(lanout AS String),CAST(osname AS String),
                CAST(utmaction AS String), CAST(countweb AS String), CAST(countapp AS String), CAST(srchwvendor AS String), CAST(computername AS String),
                CAST(srcswversion AS String), CAST(mastersrcmac AS String), CAST(srcmac AS String), CAST(srcserver AS String), 
                CAST(macid AS String), CAST(corp_id AS String),  CAST(created_at AS String)])`;

        if (CorpID && CorpID != ' ') {
            sql += ` AND  corp_id = '${CorpID}'`
        }
        sql += ` limit 10`
    } else {
        searchTerm = String(input.dstip || '').replace(/'/g, "''");
        sql = `select * from forward  WHERE dstip='${searchTerm}' `
        if (CorpID && CorpID != ' ') {
            sql += ` AND  corp_id = '${CorpID}'`
        }
        sql += ` order by datetime desc limit 1000`
    }

    try {
        const result = await client.query({ query: sql, format: 'JSONEachRow' });
        const rows = await result.json();
        return {
            status: true,
            msg: "success",
            totalLength: rows.length,
            result: rows
        };
    } catch (error) {
        console.error('Query failed:', error);
        return {
            status: false,
            msg: "error",
            result: error.message || error
        };
    }
}


async function searchIps(input, CorpID) {
    var sql = ''
    if (input.query) {
        var searchTerm = String(input.query || '').replace(/'/g, "''");
        sql = `
          SELECT * FROM ips WHERE arrayExists(x -> position(x, '${searchTerm}') > 0, [
    CAST(datetime AS String), CAST(devname AS String), CAST(devid AS String), CAST(eventtime AS String),
    CAST(tz AS String), CAST(logid AS String), CAST(type AS String), CAST(subtype AS String),
    CAST(eventtype AS String), CAST(level AS String), CAST(vd AS String), CAST(severity AS String),
    CAST(srcip AS String), CAST(srccountry AS String), CAST(dstip AS String), CAST(dstcountry AS String),
    CAST(srcintf AS String), CAST(srcintfrole AS String), CAST(dstintf AS String), CAST(dstintfrole AS String),
    CAST(sessionid AS String), CAST(action AS String), CAST(proto AS String), CAST(service AS String),
    CAST(policyid AS String), CAST(poluuid AS String), CAST(policytype AS String), CAST(attack AS String),
    CAST(srcport AS String), CAST(dstport AS String), CAST(direction AS String), CAST(attackid AS String),
    CAST(profile AS String), CAST(ref AS String), CAST(incidentserialno AS String), CAST(msg AS String),
    CAST(crscore AS String), CAST(craction AS String), CAST(crlevel AS String), CAST(computername AS String),
    CAST(macid AS String), CAST(corp_id AS String), CAST(created_at AS String)
])
`;
        if (CorpID && CorpID != ' ') {
            sql += ` AND  corp_id = '${CorpID}'`
        }
        sql += ` limit 100`
    } else {
        // searchTerm = String(input.domian || '').replace(/'/g, "''");
        // sql = `select * from dnsv2  WHERE qname='${searchTerm}' `
        // if (CorpID && CorpID != ' ') {
        //     sql += ` AND  corp_id = '${CorpID}'`
        // }
        // sql += ` order by datetime desc limit 1000`
    }

    try {
        const result = await client.query({ query: sql, format: 'JSONEachRow' });
        const rows = await result.json();
        return {
            status: true,
            msg: "success",
            totalLength: rows.length,
            result: rows
        };
    } catch (error) {
        console.error('Query failed:', error);
        return {
            status: false,
            msg: "error",
            result: error.message || error
        };
    }
}


async function searchAppctrl(input, CorpID) {
    var sql = ''
    if (input.query) {
        var searchTerm = String(input.query || '').replace(/'/g, "''");
   sql = ` SELECT * FROM appctrl WHERE arrayExists(x -> position(x, '${searchTerm}') > 0, [
    CAST(datetime AS String), CAST(devname AS String), CAST(devid AS String), CAST(eventtime AS String),
    CAST(tz AS String), CAST(logid AS String), CAST(type AS String), CAST(subtype AS String),
    CAST(eventtype AS String), CAST(level AS String), CAST(vd AS String), CAST(appid AS String),
    CAST(srcip AS String), CAST(srccountry AS String), CAST(dstip AS String), CAST(dstcountry AS String),
    CAST(srcport AS String), CAST(dstport AS String), CAST(srcintf AS String), CAST(srcintfrole AS String),
    CAST(dstintf AS String), CAST(dstintfrole AS String), CAST(proto AS String), CAST(service AS String),
    CAST(direction AS String), CAST(policyid AS String), CAST(poluuid AS String), CAST(policytype AS String),
    CAST(sessionid AS String), CAST(applist AS String), CAST(action AS String), CAST(appcat AS String),
    CAST(app AS String), CAST(hostname AS String), CAST(incidentserialno AS String), CAST(url AS String),
    CAST(msg AS String), CAST(apprisk AS String), CAST(scertcname AS String), CAST(scertissuer AS String),
    CAST(computername AS String), CAST(macid AS String), CAST(corp_id AS String), CAST(created_at AS String)
])
`;

        if (CorpID && CorpID != ' ') {
            sql += ` AND  corp_id = '${CorpID}'`
        }
        sql += ` limit 100`
    } else {
        // searchTerm = String(input.domian || '').replace(/'/g, "''");
        // sql = `select * from appctrl  WHERE qname='${searchTerm}' `
        // if (CorpID && CorpID != ' ') {
        //     sql += ` AND  corp_id = '${CorpID}'`
        // }
        // sql += ` order by datetime desc limit 1000`
    }

    try {
        const result = await client.query({ query: sql, format: 'JSONEachRow' });
        const rows = await result.json();
        return {
            status: true,
            msg: "success",
            totalLength: rows.length,
            result: rows
        };
    } catch (error) {
        console.error('Query failed:', error);
        return {
            status: false,
            msg: "error",
            result: error.message || error
        };
    }
}


async function searchSSL(input, CorpID) {
    var sql = ''
    if (input.query) {
        var searchTerm = String(input.query || '').replace(/'/g, "''");
sql = ` SELECT * FROM ssl WHERE arrayExists(x -> position(x, '${searchTerm}') > 0, [
    CAST(datetime AS String), CAST(devname AS String), CAST(devid AS String), CAST(eventtime AS String),
    CAST(tz AS String), CAST(logid AS String), CAST(type AS String), CAST(subtype AS String),
    CAST(eventtype AS String), CAST(level AS String), CAST(vd AS String), CAST(action AS String),
    CAST(policyid AS String), CAST(poluuid AS String), CAST(policytype AS String), CAST(sessionid AS String),
    CAST(service AS String), CAST(profile AS String), CAST(srcip AS String), CAST(srcport AS String),
    CAST(srccountry AS String), CAST(dstip AS String), CAST(dstport AS String), CAST(dstcountry AS String),
    CAST(srcintf AS String), CAST(srcintfrole AS String), CAST(dstintf AS String), CAST(dstintfrole AS String),
    CAST(srcuuid AS String), CAST(dstuuid AS String), CAST(proto AS String), CAST(eventsubtype AS String),
    CAST(msg AS String), CAST(hostname AS String), CAST(computername AS String), CAST(macid AS String),
    CAST(corp_id AS String), CAST(created_at AS String)
])
`;


        if (CorpID && CorpID != ' ') {
            sql += ` AND  corp_id = '${CorpID}'`
        }
        sql += ` limit 100`
    } else {
        // searchTerm = String(input.domian || '').replace(/'/g, "''");
        // sql = `select * from ssl  WHERE hostname='${searchTerm}' `
        // if (CorpID && CorpID != ' ') {
        //     sql += ` AND  corp_id = '${CorpID}'`
        // }
        // sql += ` order by datetime desc limit 1000`
    }

    try {
        const result = await client.query({ query: sql, format: 'JSONEachRow' });
        const rows = await result.json();
        return {
            status: true,
            msg: "success",
            totalLength: rows.length,
            result: rows
        };
    } catch (error) {
        console.error('Query failed:', error);
        return {
            status: false,
            msg: "error",
            result: error.message || error
        };
    }
}


async function searchWaf(input, CorpID) {
    var sql = ''
    if (input.query) {
        var searchTerm = String(input.query || '').replace(/'/g, "''");
sql = ` SELECT * FROM waf WHERE arrayExists(x -> position(x, '${searchTerm}') > 0, [
    CAST(datetime AS String), CAST(devname AS String), CAST(devid AS String), CAST(eventtime AS String),
    CAST(tz AS String), CAST(logid AS String), CAST(type AS String), CAST(subtype AS String),
    CAST(eventtype AS String), CAST(level AS String), CAST(vd AS String), CAST(policyid AS String),
    CAST(poluuid AS String), CAST(policytype AS String), CAST(sessionid AS String), CAST(profile AS String),
    CAST(srcip AS String), CAST(srcport AS String), CAST(srccountry AS String), CAST(srcuuid AS String),
    CAST(dstip AS String), CAST(dstport AS String), CAST(dstcountry AS String), CAST(dstuuid AS String),
    CAST(srcintf AS String), CAST(srcintfrole AS String), CAST(dstintf AS String), CAST(dstintfrole AS String),
    CAST(proto AS String), CAST(httpmethod AS String), CAST(service AS String), CAST(url AS String),
    CAST(agent AS String), CAST(severity AS String), CAST(action AS String), CAST(direction AS String),
    CAST(agent1 AS String), CAST(eventid AS String), CAST(msg AS String), CAST(computername AS String),
    CAST(macid AS String), CAST(corp_id AS String), CAST(created_at AS String)
])
`;

        if (CorpID && CorpID != ' ') {
            sql += ` AND  corp_id = '${CorpID}'`
        }
        sql += ` limit 100`
    } else {
        // searchTerm = String(input.domian || '').replace(/'/g, "''");
        // sql = `select * from waf  WHERE hostname='${searchTerm}' `
        // if (CorpID && CorpID != ' ') {
        //     sql += ` AND  corp_id = '${CorpID}'`
        // }
        // sql += ` order by datetime desc limit 1000`
    }

    try {
        const result = await client.query({ query: sql, format: 'JSONEachRow' });
        const rows = await result.json();
        return {
            status: true,
            msg: "success",
            totalLength: rows.length,
            result: rows
        };
    } catch (error) {
        console.error('Query failed:', error);
        return {
            status: false,
            msg: "error",
            result: error.message || error
        };
    }
}


async function searchLocal(input, CorpID) {
    var sql = ''
    if (input.query) {
        var searchTerm = String(input.query || '').replace(/'/g, "''");
sql = `
SELECT *
FROM local
WHERE arrayExists(x -> position(x, '${searchTerm}') > 0, [
    CAST(datetime AS String), CAST(devname AS String), CAST(devid AS String), CAST(eventtime AS String),
    CAST(tz AS String), CAST(logid AS String), CAST(type AS String), CAST(subtype AS String),
    CAST(level AS String), CAST(vd AS String), CAST(srcip AS String), CAST(identifier AS String),
    CAST(srcintf AS String), CAST(srcintfrole AS String), CAST(dstip AS String), CAST(dstintf AS String),
    CAST(dstintfrole AS String), CAST(sessionid AS String), CAST(proto AS String), CAST(action AS String),
    CAST(policyid AS String), CAST(policytype AS String), CAST(service AS String), CAST(trandisp AS String),
    CAST(app AS String), CAST(duration AS String), CAST(sentbyte AS String), CAST(rcvdbyte AS String),
    CAST(sentpkt AS String), CAST(rcvdpkt AS String), CAST(appcat AS String), CAST(srchwvendor AS String),
    CAST(mastersrcmac AS String), CAST(srcmac AS String), CAST(srcserver AS String), CAST(computername AS String),
    CAST(macid AS String), CAST(corp_id AS String), CAST(created_at AS String)
])
`;


        if (CorpID && CorpID != ' ') {
            sql += ` AND  corp_id = '${CorpID}'`
        }
        sql += ` limit 100`
    } else {
        // searchTerm = String(input.domian || '').replace(/'/g, "''");
        // sql = `select * from local  WHERE hostname='${searchTerm}' `
        // if (CorpID && CorpID != ' ') {
        //     sql += ` AND  corp_id = '${CorpID}'`
        // }
        // sql += ` order by datetime desc limit 1000`
    }

    try {
        const result = await client.query({ query: sql, format: 'JSONEachRow' });
        const rows = await result.json();
        return {
            status: true,
            msg: "success",
            totalLength: rows.length,
            result: rows
        };
    } catch (error) {
        console.error('Query failed:', error);
        return {
            status: false,
            msg: "error",
            result: error.message || error
        };
    }
}
module.exports = { search, searchDns, searchForwards, searchIps ,searchAppctrl,searchSSL,searchWaf,searchLocal}
