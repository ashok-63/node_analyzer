const { client } = require("../../helper/helperService");



function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

async function destinationstats(CorpID, startDate, endDate) {


    const corpCondition = (CorpID && CorpID.trim() !== '') ? ` AND corp_id = '${CorpID}'` : '';

    var sql = `SELECT  dstip,  COUNT(*) AS hit_count,
            ROUND( (COUNT(*) * 100.0) / ( SELECT COUNT(*) FROM forward WHERE datetime between '${startDate}' AND '${endDate}' ${corpCondition} ), 2 ) AS percentage,
            ROUND( (SUM(sentbyte) + SUM(rcvdbyte)) / 1048576, 2 ) AS total_bytes_MB
            FROM forward where datetime BETWEEN '${startDate}' AND '${endDate}' ${corpCondition} GROUP BY dstip  ORDER BY hit_count DESC  limit 10 `

    var countSql = `SELECT COUNT(DISTINCT dstip) as count  FROM forward where datetime BETWEEN '${startDate}' AND '${endDate}' ${corpCondition} `
    try {
        const [result, totalCountResult] = await Promise.all([
            client.query({ query: sql, format: 'JSONEachRow' }).then(res => res.json()),
            client.query({ query: countSql, format: 'JSONEachRow' }).then(res => res.json()),
        ]);

        return ({
            status: true,
            msg: "success",
            totalCountResult: totalCountResult[0].count,
            result: result
        })
    } catch (error) {
        console.log(error);
        return ({
            status: false,
            msg: "Something went Wrong",
        })
    }
}


async function destinationsDetails(CorpID, dstip) {
    var destinationsDetailsSql = ''
    const today = new Date();
    const formattedToday = formatDate(today);
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);
    const formattedTomorrow = formatDate(tomorrow);

    destinationsDetailsSql += `SELECT  srcip,  COUNT(*) AS hit_count, srcname,
                               ROUND((COUNT(*) * 100.0) / (SELECT COUNT(*) FROM forward), 2) AS percentage,
                               ROUND((SUM(sentbyte) + SUM(rcvdbyte)) / 1048576, 2) AS total_bytes_MB  FROM forward
                               where dstip = '${dstip}'  `

    if (CorpID && CorpID != ' ') {
        destinationsDetailsSql += ` AND  corp_id = '${CorpID}'`
    }

    destinationsDetailsSql += ` GROUP BY srcip ,srcname  ORDER BY hit_count DESC ;`

    try {
        var result = await client.query({ query: destinationsDetailsSql, format: 'JSONEachRow' }).then(res => res.json());
        return ({
            status: true,
            msg: "success",
            result: result
        })
    } catch (error) {
        console.log(error);
        return ({
            status: false,
            msg: "Something went Wrong",
        })
    }
}


async function trafficByTime(CorpID, id, startDate, endDate) {
            let trafficByTimeSql = `SELECT toStartOfHour(datetime) AS hour,`;
            let MinMaxAvgINOUTTraffic = `SELECT `;
            const unit = (id || '').toLowerCase();
 switch (unit)
            {
                case 'kb':
                trafficByTimeSql += ` sum(sentbyte) AS total_sent,sum(rcvdbyte) AS total_rcvd `;
                MinMaxAvgINOUTTraffic += `
                                        MIN(sentbyte) AS min_IN_Traffic_KB,
                                        MAX(sentbyte) AS max_IN_Traffic_KB,
                                        AVG(sentbyte) AS avg_IN_Traffic_KB, 
                                        MIN(rcvdbyte) AS min_OUT_Traffic_KB,
                                        MAX(rcvdbyte) AS max_OUT_Traffic_KB,
                                        AVG(rcvdbyte) AS avg_OUT_Traffic_KB `;

                break;
                case 'mb':
                trafficByTimeSql += `round(sum(sentbyte) / 1048576, 2) AS total_sent, round(sum(rcvdbyte) / 1048576, 2) AS total_rcvd `;
                MinMaxAvgINOUTTraffic += `
                                        ROUND(MIN(sentbyte) / 1048576, 2) AS min_IN_Traffic_MB, 
                                        ROUND(MAX(sentbyte) / 1048576, 2) AS max_IN_Traffic_MB, 
                                        ROUND(AVG(sentbyte) / 1048576, 2) AS avg_IN_Traffic_MB,
                                        ROUND(MIN(rcvdbyte) / 1048576, 2) AS min_OUT_Traffic_MB, 
                                        ROUND(MAX(rcvdbyte) / 1048576, 2) AS max_OUT_Traffic_MB, 
                                        ROUND(AVG(rcvdbyte) / 1048576, 2) AS avg_OUT_Traffic_MB`;
                break;

                case 'gb':
                default:
                trafficByTimeSql += `round(sum(sentbyte) / 1073741824, 2) AS total_sent, round(sum(rcvdbyte) / 1073741824, 2) AS total_rcvd `;
                MinMaxAvgINOUTTraffic += ` ROUND(MIN(sentbyte) / 1073741824, 2) AS min_IN_Traffic_GB,
                                       ROUND(MAX(sentbyte) / 1073741824, 2) AS max_IN_Traffic_GB,
                                       ROUND(AVG(sentbyte) / 1073741824, 2) AS avg_IN_Traffic_GB,
                                       ROUND(MIN(rcvdbyte) / 1073741824, 2) AS min_OUT_Traffic_GB,
                                       ROUND(MAX(rcvdbyte) / 1073741824, 2) AS max_OUT_Traffic_GB,
                                       ROUND(AVG(rcvdbyte) / 1073741824, 2) AS avg_OUT_Traffic_GB`;
                break;
            }

    trafficByTimeSql += `FROM forward  WHERE datetime BETWEEN '${startDate}' AND '${endDate}'`;

    if (CorpID && CorpID != ' ') {
        trafficByTimeSql += ` AND  corp_id = '${CorpID}'`
    }
    trafficByTimeSql += ` GROUP BY hour ORDER BY hour ASC;`
    MinMaxAvgINOUTTraffic += ` FROM forward WHERE datetime BETWEEN '${startDate}' AND '${endDate}'`
    if (CorpID && CorpID != ' ') {
        MinMaxAvgINOUTTraffic += ` AND  corp_id = '${CorpID}'`
    }

    try {
        const [response, MinMaxAvgINOUTTrafficRes,] = await Promise.all([
            client.query({ query: trafficByTimeSql, format: 'JSONEachRow' }),
            client.query({ query: MinMaxAvgINOUTTraffic, format: 'JSONEachRow' }),
        ]);

        const result = await response.json();
        const MinMaxAvgINOUTTrafficdata = await MinMaxAvgINOUTTrafficRes.json();

        return {
            status: true,
            msg: "success",
            result,
            MinMaxAvgINOUTTrafficdata
        };
    } catch (error) {
        console.error("Error executing query:", error);
        return {
            status: false,
            msg: "Something went wrong"
        };
    }
}

async function sourcestats(CorpID, startDate, endDate) {
    const corpCondition = (CorpID && CorpID.trim() !== '') ? ` AND corp_id = '${CorpID}'` : '';
    var sql = `SELECT  srcip, srcname, ROUND(SUM(sentbyte)/ ( 1024 * 1024  * 1024 ),2 ) AS totalsentbyte,
               ROUND(SUM(rcvdbyte)/ ( 1024 * 1024  * 1024 ),2 ) AS totalrcvdbyte,
               ROUND ( (SUM(sentbyte) + SUM(rcvdbyte) ) / ( 1024 * 1024 * 1024  ),2 ) AS totalbytes
               FROM forward where datetime BETWEEN '${startDate}' AND '${endDate}'  ${corpCondition} GROUP BY srcip ,srcname ORDER BY totalbytes DESC  limit 10`;

    var countSql = `SELECT COUNT(DISTINCT srcip) as count  FROM forward where datetime BETWEEN '${startDate}' AND '${endDate}'  ${corpCondition} `

    try {
        const [result, totalCountResult] = await Promise.all([
            client.query({ query: sql, format: 'JSONEachRow' }).then(res => res.json()),
            client.query({ query: countSql, format: 'JSONEachRow' }).then(res => res.json()),
        ]);

        return ({
            status: true,
            msg: "success",
            totalCountResult: totalCountResult[0].count,
            result: result
        })
    } catch (error) {
        console.log(error);
        return ({
            status: false,
            msg: "Something went Wrong",
        })
    }
}

async function webtopdomain(CorpID) {
    var sql = ` SELECT count, domain, category_name, cat_id, corp_id , action FROM (
            SELECT *, ROW_NUMBER() OVER (PARTITION BY domain ORDER BY count DESC) AS rn  FROM  "mv_hostname_summary_7days"
            WHERE domain NOT IN (SELECT domain FROM white_list_domain)
            AND action='A' ${CorpID && CorpID !== ' ' ? `AND corp_id='${CorpID}'` : ''} ) sub
            WHERE sub.rn = 1 ORDER BY count DESC LIMIT 10 `;
    try {
        const [result] = await Promise.all([
            client.query({ query: sql, format: 'JSONEachRow' }).then(res => res.json()),
        ]);

        return ({
            status: true,
            msg: "success",
            result: result
        })
    } catch (error) {
        console.log(error);
        return ({
            status: false,
            msg: "Something went Wrong",
        })
    }
}

async function dnstopdomain(CorpID) {
    var sql = ` SELECT domain, domain_count, action, corp_id
            FROM ( SELECT *, ROW_NUMBER() OVER (PARTITION BY domain ORDER BY domain_count DESC) AS rn
            FROM mv_dns_1month WHERE domain NOT IN (SELECT domain FROM dns_white_list_domain)
            AND action='A' ${CorpID && CorpID !== ' ' ? `AND corp_id='${CorpID}'` : ''} ) sub
            WHERE sub.rn = 1 ORDER BY domain_count DESC LIMIT 10` ;
    try {
        const [result] = await Promise.all([
            client.query({ query: sql, format: 'JSONEachRow' }).then(res => res.json()),
        ]);

        return ({
            status: true,
            msg: "success",
            result: result
        })
    } catch (error) {
        console.log(error);
        return ({
            status: false,
            msg: "Something went Wrong",
        })
    }
}

async function webfilterallowedurl(CorpID, startDate, endDate) {
    const corpCondition = (CorpID && CorpID.trim() !== '') ? ` AND corp_id = '${CorpID}'` : '';
    var sql = `SELECT count(*) as hit, url, ROUND(SUM(sentbyte + rcvdbyte) / 1048576, 2) AS total_bytes_mb,
                ROUND((count(*) / (SELECT count(*) FROM webv2 WHERE datetime BETWEEN '${startDate}' AND '${endDate}')) * 100, 2) AS hit_percentage 
                FROM webv2 WHERE datetime BETWEEN '${startDate}' AND '${endDate}' ${corpCondition} AND  action = 'P'  GROUP BY url ORDER BY hit DESC limit 10;`
    var countSql = `SELECT COUNT(DISTINCT url) as count  FROM webv2 where datetime BETWEEN '${startDate}' AND '${endDate}' ${corpCondition}  AND  action = 'P'`

    try {
        const [result, totalCountResult] = await Promise.all([
            client.query({ query: sql, format: 'JSONEachRow' }).then(res => res.json()),
            client.query({ query: countSql, format: 'JSONEachRow' }).then(res => res.json()),
        ]);

        return ({
            status: true,
            msg: "success",
            result: result,
            totalCountResult: totalCountResult[0].count
        })
    } catch (error) {
        console.log(error);
        return ({
            status: false,
            msg: "Something went Wrong",
        })
    }
}

async function webfilterblockedurl(CorpID, startDate, endDate) {
    const corpCondition = (CorpID && CorpID.trim() !== '') ? ` AND corp_id = '${CorpID}'` : '';
    var sql = `SELECT count(*) as hit, url, ROUND(SUM(sentbyte + rcvdbyte) / 1048576, 2) AS total_bytes_mb,
               ROUND((count(*) / (SELECT count(*) FROM webv2 WHERE datetime BETWEEN '${startDate}' AND '${endDate}')) * 100, 2) AS hit_percentage 
               FROM webv2 WHERE datetime BETWEEN '${startDate}' AND '${endDate}' ${corpCondition} AND  action = 'B'  GROUP BY url ORDER BY hit DESC limit 10;`
    var countSql = `SELECT COUNT(DISTINCT url) as count  FROM webv2 where datetime BETWEEN '${startDate}' AND '${endDate}' ${corpCondition}  AND  action = 'B' `

    try {
        const [result, totalCountResult] = await Promise.all([
            client.query({ query: sql, format: 'JSONEachRow' }).then(res => res.json()),
            client.query({ query: countSql, format: 'JSONEachRow' }).then(res => res.json()),
        ]);

        return ({
            status: true,
            msg: "success",
            result: result,
            totalCountResult: totalCountResult[0].count
        })
    } catch (error) {
        console.log(error);
        return ({
            status: false,
            msg: "Something went Wrong",
        })
    }
}


async function topforwardapps(CorpID, startDate, endDate) {
    const corpCondition = (CorpID && CorpID.trim() !== '') ? ` AND corp_id = '${CorpID}'` : '';
    var sql = `SELECT app, count(*) as hit, ROUND(SUM(sentbyte + rcvdbyte) / 1048576, 2) AS total_bytes_mb, 
                ROUND((count(*) / (SELECT count(*) FROM forward WHERE datetime BETWEEN '${startDate}' AND '${endDate}')) * 100, 2) AS hit_percentage FROM forward 
                WHERE  datetime BETWEEN '${startDate}' AND '${endDate}' ${corpCondition} AND app <> ''  GROUP BY app ORDER BY hit DESC limit 10;`
    var countSql = `SELECT COUNT(DISTINCT app) as count  FROM forward where datetime BETWEEN '${startDate}' AND '${endDate}' ${corpCondition} `
    try {
        const [result, totalCountResult] = await Promise.all([
            client.query({ query: sql, format: 'JSONEachRow' }).then(res => res.json()),
            client.query({ query: countSql, format: 'JSONEachRow' }).then(res => res.json()),
        ]);
        return ({
            status: true,
            msg: "success",
            result: result,
            totalCountResult: totalCountResult[0].count
        })
    } catch (error) {
        console.log(error);
        return ({
            status: false,
            msg: "Something went Wrong",
        })
    }
}

async function topforwardappcat(CorpID, startDate, endDate) {
    const corpCondition = (CorpID && CorpID.trim() !== '') ? ` AND corp_id = '${CorpID}'` : '';

    var sql = `SELECT appcat, count(*) as hit, ROUND(SUM(sentbyte + rcvdbyte) / 1048576, 2) AS total_bytes_mb, 
               ROUND((count(*) / (SELECT count(*) FROM forward WHERE datetime BETWEEN '${startDate}' AND '${endDate}')) * 100, 2) AS hit_percentage FROM forward 
               WHERE datetime BETWEEN '${startDate}' AND '${endDate}' ${corpCondition}  AND appcat != 'unscanned' GROUP BY appcat ORDER BY hit DESC limit 10;`

    var countSql = `SELECT COUNT(DISTINCT appcat) as count  FROM forward where datetime BETWEEN '${startDate}' AND '${endDate}' ${corpCondition} `
    try {
        const [result, totalCountResult] = await Promise.all([
            client.query({ query: sql, format: 'JSONEachRow' }).then(res => res.json()),
            client.query({ query: countSql, format: 'JSONEachRow' }).then(res => res.json()),
        ]);

        return ({
            status: true,
            msg: "success",
            result: result,
            totalCountResult: totalCountResult[0].count
        })
    } catch (error) {
        console.log(error);
        return ({
            status: false,
            msg: "Something went Wrong",
        })
    }
}


module.exports = { destinationstats, destinationsDetails, trafficByTime, formatDate, sourcestats, webtopdomain, dnstopdomain, webfilterallowedurl, webfilterblockedurl, topforwardapps, topforwardappcat }    