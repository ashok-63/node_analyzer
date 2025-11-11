const { client } = require("../../helper/helperService");


/*
async function forwardTopDestIp(offset, limit, sortby = 'mv2.hitcount', order = 'desc', CorpID, startDate, endDate) {
    try {
        let whereClauses = [
            `mv2.dstip NOT IN (SELECT dstip FROM goodIp)`,
            `mv2.indatetime BETWEEN '${startDate}' AND '${endDate}'`
        ];
        if (CorpID && CorpID.trim() !== '') {
            whereClauses.push(`mv2.corp_id = '${CorpID}'`);
        }
        const whereSql = whereClauses.join(' AND ');
        const baseGroupedQuery = `
            SELECT mv2.dstip, mv2.hitcount, mv2.corp_id, mv2.dstport, mv2.proto,
                   mv2.indatetime, mv2.first_seen, mv2.service, mv2.last_seen, w.hostname, w.service as webservice
            FROM mv_Ip4hitCount_orglevelv2 AS mv2
            LEFT JOIN webv2 AS w ON mv2.dstip = w.dstip
            WHERE ${whereSql}
            GROUP BY mv2.dstip, mv2.hitcount, mv2.corp_id, mv2.dstport, mv2.proto,
                     mv2.indatetime, mv2.first_seen, mv2.service, mv2.last_seen, w.hostname, w.service
        `;
        const countSql = `SELECT COUNT(*) AS totalCount FROM (${baseGroupedQuery}) AS subquery`;
        const countResult = await client.query({ query: countSql, format: 'JSONEachRow' });
        const countData = await countResult.json();
        const totalCount = countData[0]?.totalCount || 0;

        const dataSql = `
            ${baseGroupedQuery}
            ORDER BY ${sortby} ${order}
            LIMIT ${limit} OFFSET ${offset}
        `;
        const result = await client.query({ query: dataSql, format: 'JSONEachRow' });
        const data = await result.json();
        return { status: true, msg: "success", totalLength: totalCount, result: data };
    } catch (error) {
        console.error('Query failed:', error);
        return { status: false, msg: "error", result: error };
    }
};
*/



async function forwardTopDestIp(offset, limit, sortby = 'mv2.hitcount', order = 'desc', CorpID, startDate, endDate) {
    try {
        let whereClauses = [
            `mv2.dstip NOT IN (SELECT dstip FROM goodIp)`,
            `mv2.indatetime BETWEEN '${startDate}' AND '${endDate}'`
        ];

        if (CorpID && CorpID.trim() !== '') {
            whereClauses.push(`mv2.corp_id = '${CorpID}'`);
        }

        const whereSql = whereClauses.join(' AND ');

        // Base SQL query with window function to rank by hitcount
        const baseGroupedQuery = `SELECT * 
FROM (
    SELECT
        mv2.dstip,
        mv2.hitcount,
        mv2.corp_id,
        mv2.dstport,
        mv2.proto,
        mv2.indatetime,
        mv2.first_seen,
        mv2.service,
        mv2.last_seen,
        arrayStringConcat(arrayDistinct(groupArray(w.service)), ', ') AS webservices,
        ROW_NUMBER() OVER (PARTITION BY mv2.dstip ORDER BY mv2.hitcount DESC) AS rank
    FROM mv_Ip4hitCount_orglevelv2 mv2
    LEFT JOIN webv2 w ON mv2.dstip = w.dstip
    WHERE ${whereSql}
    GROUP BY mv2.dstip, mv2.hitcount, mv2.corp_id, mv2.dstport, mv2.proto,
             mv2.indatetime, mv2.first_seen, mv2.service, mv2.last_seen
) AS Ranked
WHERE rank = 1 
`;

        // Query to count the total number of rows
        const countSql = `SELECT COUNT(*) AS totalCount FROM (${baseGroupedQuery}) AS subquery`;

        // Execute count query
        const countResult = await client.query({ query: countSql, format: 'JSONEachRow' });
        const countData = await countResult.json();
        const totalCount = countData[0]?.totalCount || 0;

        // Query to fetch the actual data with pagination
        const dataSql = `
            ${baseGroupedQuery}
            ORDER BY ${sortby} ${order}
            LIMIT ${limit} OFFSET ${offset} `;

        // Execute the data query
        const result = await client.query({ query: dataSql, format: 'JSONEachRow' });
        const data = await result.json();

        // Return the result with totalCount
        return {
            status: true,
            msg: "success",
            totalLength: totalCount,  // Fixed this to return the actual `totalCount` value
            result: data
        };
    } catch (error) {
        console.error('Query failed:', error);
        return {
            status: false,
            msg: "error",
            result: error
        };
    }
};


async function getDestIP(ip) {
    const sql = `SELECT hostname , count(hostname) as hostcount from webv2  WHERE dstip ='${ip.dstip}' GROUP BY hostname  order by hostcount desc limit 100;`;
    const dstDetails = await client.query({ query: sql, format: 'JSONEachRow' });
    const resullt = await dstDetails.json();
    var computernames = [];
    computernames = await getcomputernames(ip.dstip);
    return { status: true, resullt: resullt, computernames: computernames.computernames }
}

async function getcomputernames(ip) {
    // const sql = `select  computername from forward  where dstip = '${ip}' GROUP BY computername;`;
    const sql = `select  computername , srcip , count(computername) as count from forward  where dstip = '${ip}' GROUP BY computername , srcip  order by count desc ;`;
    const dstDetails = await client.query({ query: sql, format: 'JSONEachRow' });
    var resullt = await dstDetails.json();
    return { status: true, computernames: resullt }
}

function addgoodip(body) {
    return new Promise(async (resolve, reject) => {
        try {

            const insertPromises = body.map((item) => {
                const { dstip = null, dstport = null, proto = null, service = null, hitcount = null, domain = null, webservice = null, host_count = null, corp_id = null, friendly_name = null } = item;
                return client.insert({
                    table: 'goodIp',
                    format: 'JSONEachRow',
                    values: [
                        {
                            dstip,
                            dstport,
                            proto,
                            service,
                            hitcount,
                            domain,
                            webservice,
                            host_count,
                            corp_id,
                            friendly_name
                        }
                    ]
                });
            });

            // Wait for all insertions to complete
            const result = await Promise.all(insertPromises);

            // Check if all insertions were successful
            if (result && result.length > 0) {
                resolve({
                    status: true,
                    msg: `Good IP added successfully.`
                });
            } else {
                resolve({
                    status: false,
                    msg: 'Something went Wrong'
                });
            }
        } catch (error) {
            // Catch and send an error message
            reject({
                status: false,
                msg: `Error occurred during insertion:`,
                error: `${error.message || error}`
            });
        }
    });
}


function deleteip(body) {
    return new Promise(async (resolve, reject) => {
        try {
            const deletePromises = body.map(async (item) => {
                const deleteQuery = `DELETE FROM goodIp WHERE dstip = '${item}'`;
                return client.command({ query: deleteQuery });
            });
            const results = await Promise.all(deletePromises);
            resolve({ status: true, msg: "IP Delete Successfully." });
        } catch (error) {
            console.error('Query failed:', error);
            reject({ status: false, msg: "Error", result: error });
        }
    });
}

async function forwardSrcipCount(offset = 0, limit = 50, sortby = 'totalbytes', order = 'DESC', startDate, endDate, CorpID = null, filterData) {
    return new Promise(async (resolve, reject) => {
        try {



            let forwardCountSql = ` SELECT srcip, srcname,
                                    ROUND(SUM(sentbyte)/(1024*1024*1024),2) AS totalsentbyte,
                                    ROUND(SUM(rcvdbyte)/(1024*1024*1024),2) AS totalrcvdbyte,
                                    ROUND((SUM(sentbyte)+SUM(rcvdbyte))/(1024*1024*1024),2) AS totalbytes
                                    FROM forward
                                    WHERE datetime BETWEEN '${startDate}' AND '${endDate}' `;

            if (CorpID && CorpID.trim() !== '') {
                forwardCountSql += ` AND corp_id = '${CorpID}'`;
            }

            if (filterData) {
                if (filterData.srcip && filterData.srcip.trim() !== '') {
                    forwardCountSql += ` AND srcip = '${filterData.srcip}'`;
                }
                if (filterData.srcname && filterData.srcname.trim() !== '') {
                    forwardCountSql += ` AND srcname = '${filterData.srcname}'`;
                }
            }

            forwardCountSql += ` GROUP BY srcip, srcname ORDER BY ${sortby} ${order} LIMIT ${limit} OFFSET ${offset}; `;

            // console.log('forwardCountSql:', forwardCountSql);


            let computerNameSql = `SELECT srcname FROM forward`;
            if (CorpID && CorpID != ' ') {
                computerNameSql += ` WHERE corp_id = '${CorpID}'`;
            }
            computerNameSql += ` GROUP BY srcname ORDER BY srcname DESC`;




            let srcip = `SELECT srcip FROM forward`;
            if (CorpID && CorpID.trim() !== '') {
                srcip += ` WHERE corp_id = '${CorpID}'`;
            }
            srcip += ` GROUP BY srcip ORDER BY srcip DESC`;



            const countSql = `SELECT COUNT(*) AS total FROM ( SELECT srcip, srcname FROM forward WHERE datetime BETWEEN '${startDate}' AND '${endDate}' GROUP BY srcip, srcname ); `;

            const [dataRes, countRes, computerNameResult, sourceIp] = await Promise.all([
                client.query({ query: forwardCountSql, format: 'JSONEachRow' }),
                client.query({ query: countSql, format: 'JSONEachRow' }),
                client.query({ query: computerNameSql, format: 'JSONEachRow' }),
                client.query({ query: srcip, format: 'JSONEachRow' })
            ]);

            const result = await dataRes.json();
            const countResult = await countRes.json();
            const computerNameData = await computerNameResult.json();
            const sourceIpData = await sourceIp.json();

            // Map values
            const srcnames = computerNameData.map(item => item.srcname);
            const sourceIps = sourceIpData.map(item => item.srcip);

            // Total count
            const total = countResult[0]?.total || 0;

            resolve({
                status: true,
                msg: "success",
                result: result,
                totalLength: total,
                srcnames,
                sourceIps
            });
        } catch (error) {
            console.error('Query failed:', error);
            reject({ status: false, msg: "Error", result: error });
        }
    });
}

async function forwardDstipCount(dstoffset = 0, dstlimit = 50, dstsortby = 'totalbytes', dstorder = 'DESC', srcip, startDate, endDate, CorpID = null, filterData) {
    return new Promise(async (resolve, reject) => {
        try {
            let forwardDstipCountSql = `SELECT  fw.dstip,  fw.app, wb.hostname,  ROUND(SUM(fw.sentbyte)/(1024*1024),2) AS totalsentbyte,   
            ROUND(SUM(fw.rcvdbyte)/(1024*1024),2) AS totalrcvdbyte,  ROUND(SUM(fw.sentbyte + fw.rcvdbyte)/(1024*1024),2) AS totalbytes FROM forward fw ANY INNER JOIN 
            (SELECT dstip, hostname FROM webv2  WHERE srcip='${srcip}') wb  ON wb.dstip = fw.dstip WHERE fw.datetime BETWEEN '${startDate}' AND '${endDate}'`;


            if (filterData?.dstip?.trim()) {
                forwardDstipCountSql += ` AND fw.dstip = '${filterData.dstip}'`;
            }

            if (filterData?.app?.trim()) {
                forwardDstipCountSql += ` AND fw.app = '${filterData.app}'`;
            }


            forwardDstipCountSql += ` GROUP BY fw.dstip, fw.app, wb.hostname ORDER BY ${dstsortby} ${dstorder} LIMIT ${dstlimit} OFFSET ${dstoffset}`;


            console.log("forwardDstipCountSql========");
            console.log(forwardDstipCountSql);
            

            const countSql = `SELECT COUNT(*) AS total FROM ( SELECT dstip FROM forward WHERE datetime BETWEEN '${startDate}' AND '${endDate}' AND srcip = '${srcip}' GROUP BY dstip ); `;


            let DestinationSql = `SELECT dstip FROM forward Where  srcip='${srcip}'`;
            if (CorpID && CorpID != ' ') {
                DestinationSql += ` AND corp_id = '${CorpID}'`;
            }
            DestinationSql += ` GROUP BY dstip ORDER BY dstip DESC`;
            let ApplicationSql = `SELECT app FROM forward Where  srcip='${srcip}'`;
            if (CorpID && CorpID != ' ') {
                ApplicationSql += ` AND corp_id = '${CorpID}'`;
            }
            ApplicationSql += ` GROUP BY app ORDER BY app DESC`;
            // Query ClickHouse
            const [dataRes, countRes, DestinationRes, ApplicationRes] = await Promise.all([
                client.query({ query: forwardDstipCountSql, format: 'JSONEachRow' }),
                client.query({ query: countSql, format: 'JSONEachRow' }),
                client.query({ query: DestinationSql, format: 'JSONEachRow' }),
                client.query({ query: ApplicationSql, format: 'JSONEachRow' }),
            ]);

            const result = await dataRes.json();
            const countResult = await countRes.json();
            const DestinationData = await DestinationRes.json();
            const AppData = await ApplicationRes.json();


            const total = countResult[0]?.total || 0;
            const dstip = DestinationData.map(item => item.dstip);
            const app = AppData.map(item => item.app);


            resolve({
                status: true,
                msg: "success",
                result: result,
                totalLength: total,
                dstip,
                app
            });
        } catch (error) {
            console.error('Query failed:', error);
            reject({ status: false, msg: "Error", result: error });
        }
    });
}


module.exports = { forwardTopDestIp, getDestIP, addgoodip, deleteip, forwardSrcipCount, forwardDstipCount }