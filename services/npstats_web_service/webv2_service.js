const { client } = require("../../helper/helperService");

function webv2(offset = 0, limit = 50, sortby = 'datetime', order = 'desc', CorpID = null, startDate, endDate, filterData) {
    return new Promise(async (resolve, reject) => {
        try {

            let dataSql = `SELECT * FROM webv2 WHERE ratemethod = 'domain' `;

            if (CorpID && CorpID != ' ') {
                dataSql += `  AND hostname NOT IN (SELECT domain FROM white_list_domain WHERE corp_id = '${CorpID}' ) `
                dataSql += ` AND corp_id = '${CorpID}'`;
            } else {
                dataSql += `  AND hostname NOT IN (SELECT domain FROM white_list_domain) `
            }

            if (filterData) {
                if (filterData.srcip && filterData.srcip != ' ') {
                    dataSql += ` AND srcip = '${filterData.srcip}'`;
                }
                if (filterData.computername && filterData.computername != ' ') {
                    dataSql += ` AND computername = '${filterData.computername}'`;
                }
                if (filterData.action && filterData.action != ' ') {
                    dataSql += ` AND action = '${filterData.action}'`;
                }
            }

            dataSql += ` AND  datetime BETWEEN '${startDate}' AND '${endDate}' ORDER BY ${sortby} ${order} LIMIT ${limit} OFFSET ${offset}`;

            let computerNameSql = `SELECT computername FROM webv2`;
            if (CorpID && CorpID != ' ') {
                computerNameSql += ` WHERE corp_id = '${CorpID}'`;
            }
            computerNameSql += ` GROUP BY computername ORDER BY computername DESC`;

            let countSql = `SELECT COUNT(*) AS total FROM webv2 WHERE ratemethod = 'domain' AND hostname NOT IN (SELECT domain FROM white_list_domain)`;
            if (CorpID && CorpID != ' ') {
                countSql += ` AND corp_id = '${CorpID}'`;
            }
            countSql += ` AND  datetime BETWEEN '${startDate}' AND '${endDate}' `;

            let srcip = `SELECT srcip FROM webv2`;

            if (CorpID && CorpID.trim() !== '') {
                srcip += ` WHERE corp_id = '${CorpID}'`;
            }

            srcip += ` GROUP BY srcip ORDER BY srcip DESC`;

            const [dataResult, computerNameResult, totalCountResult, sourceIp] = await Promise.all([
                client.query({ query: dataSql, format: 'JSONEachRow' }).then(res => res.json()),
                client.query({ query: computerNameSql, format: 'JSONEachRow' }).then(res => res.json()),
                client.query({ query: countSql, format: 'JSONEachRow' }).then(res => res.json()),
                client.query({ query: srcip, format: 'JSONEachRow' }).then(res => res.json()),
            ]);
            const computerNames = computerNameResult.map(item => item.computername);
            const totalCount = totalCountResult[0]?.total || 0;
            const SourceIp = sourceIp.map(item => item.srcip);

            let fieldsName = [];
            if (dataResult.length > 0) {
                fieldsName = Object.keys(dataResult[0]);
            } else {
                fieldsName = await getfieldsName();
            }
            resolve({
                status: true,
                msg: "success",
                fieldsName,
                totalLength: totalCount,
                result: dataResult,
                computerNames,
                SourceIp
            });
        } catch (error) {
            console.error('Query failed:', error);
            resolve({
                status: false,
                msg: "error",
                error: error.message
            });
        }
    });
}

async function getfieldsName() {
    try {
        const result = await client.query({ query: `SHOW COLUMNS FROM webv2`, format: 'JSONEachRow' });
        const fields = await result.json();
        return fields.map(item => item.field);
    } catch (error) {
        console.error("Error in getfieldsName:", error);
        return [];
    }
}

module.exports = { webv2 }