const { client } = require("../../helper/helperService");

async function getTotalCount() {
    try {
        const countSql = `SELECT COUNT(*) AS total FROM phase4_v2`;
        const countResult = await client.query({ query: countSql, format: 'JSONEachRow' });
        const countData = await countResult.json();
        return countData[0].total;
    } catch (error) {
        return error;
    }
}

function phase4_v2(offset, limit, sortby, order = 'desc') {
    return new Promise(async (resolve, reject) => {
        try {
            // const sql = `SELECT * FROM phase4_v2 order by ${sortby} ${order} LIMIT ${limit} OFFSET ${offset}`;

            const sql = `SELECT  max(isgood) as isgood, max(signer) as signer, max(fdesc) as fdesc, count(fmd5) as hitcount , NPKey, CorpIDString, rgnmd5,  coalesce(CAST(max(fmd5) AS String), '')  as fmd5_, coalesce(CAST(max(pmd5) AS String), '')  as pmd5_, min(fseen) AS firstSeenn, versionmd5, max(lseen) AS lastSeen,  MIN(fpath) AS fpath , CorpIDint FROM phase4_v2 GROUP BY  CorpIDString, NPKey, rgnmd5, fmd5, pmd5, versionmd5 , CorpIDint order by ${sortby} ${order} LIMIT ${limit} OFFSET ${offset}`;
            const result = await client.query({ query: sql, format: 'JSONEachRow' });
            const data = await result.json();
            const fieldsName = [];
            const entries = Object.entries(data[0]);
            for (const [key, value] of entries) {
                if (key) { // Example condition: push even numbers
                    fieldsName.push(key);
                }
            }
            const totalCount = await getTotalCount();
            resolve({ status: true, msg: "success", totalLength: totalCount, result: data , fieldsName : fieldsName});
        } catch (error) {
            console.error('Query failed:', error);
            resolve({ status: false, msg: "error", result: error });
        }
    });
}

async function getfieldsName() {
    const countSql = `SHOW COLUMNS FROM phase4_v2`;
    const countResult = await client.query({ query: countSql, format: 'JSONEachRow' });
    const countDataFields = await countResult.json();
    return countDataFields.map(item => item.field) // Assuming the result is an array with a single object
}

module.exports = { phase4_v2 }    