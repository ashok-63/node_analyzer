
const { client } = require("../../helper/helperService");

async function getTotalCount() {
    try {
        const countSql = `SELECT COUNT(*) AS total FROM ZVMONLOG`;
        const countResult = await client.query({ query: countSql, format: 'JSONEachRow' });
        const countData = await countResult.json();
        return countData[0].total;
    } catch (error) {
        return error;
    }
}

function webzvmonlog(offset, limit, sortby, order = 'desc') {
    return new Promise(async (resolve, reject) => {
        try {
            const sql = `SELECT * FROM ZVMONLOG order by ${sortby} ${order} LIMIT ${limit} OFFSET ${offset}`;
            const result = await client.query({ query: sql, format: 'JSONEachRow' });
            const data = await result.json();
            const fieldsName = [];
            const entries = Object.entries(data[0]);
            for (const [key, value] of entries) {
                 fieldsName.push(key);
            }
            const totalCount = await getTotalCount();
            resolve({ status: true, msg: "success", totalLength: totalCount, fieldsName: fieldsName , result: data});
        } catch (error) {
            console.error('Query failed:', error);
            resolve({ status: false, msg: "error", result: error });
        }
    });
}

module.exports = { webzvmonlog }    