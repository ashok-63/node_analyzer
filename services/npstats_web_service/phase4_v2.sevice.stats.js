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
            const sql = `SELECT * FROM phase4_v2 order by ${sortby} ${order} LIMIT ${limit} OFFSET ${offset}`;
            const result = await client.query({ query: sql, format: 'JSONEachRow' });
            const data = await result.json();
            const totalCount = await getTotalCount();
            const fieldsName = await getfieldsName();
            resolve({ status: true, msg: "success", totalLength: totalCount, result: data , fieldsName : fieldsName});
        } catch (error) {
            console.error('Query failed:', error);
            reject({ status: false, msg: "error", result: error });
        }
    });
}

async function getfieldsName() {
    const countSql = `SHOW COLUMNS FROM phase4_v2`;
    const countResult = await client.query({ query: countSql, format: 'JSONEachRow' });
    const countDataFields = await countResult.json();
    return countDataFields.map(item => item.field)
}

module.exports = { phase4_v2 }    