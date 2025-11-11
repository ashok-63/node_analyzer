 const { client } = require("../../helper/helperService");

async function getTotalCount() {
    const countSql = `SELECT COUNT(*) AS total FROM apconv3`;
    const countResult = await client.query({ query: countSql, format: 'JSONEachRow' });
    const countData = await countResult.json();
    return countData[0].total; // Assuming the result is an array with a single object
}

function clickhousefun(offset, limit, sortby, order='desc') {
    return new Promise(async (resolve, reject) => {
        try {
            const sql = `SELECT * FROM apconv3 order by ${sortby} ${order} LIMIT ${limit} OFFSET ${offset}`;
            const result = await client.query({ query: sql, format: 'JSONEachRow' });
            const data = await result.json();
            const totalCount = await getTotalCount();
            const fieldsName = await getfieldsName();
            resolve({ status: true, msg: "success", totalLength: totalCount,  result: data , fieldsName : fieldsName });

        } catch (error) {
            console.error('Query failed:', error);
            resolve({ status: false, msg: "error", result: error });
        }
    });
}


async function getfieldsName() {
    const countSql = `SHOW COLUMNS FROM apconv3`;
    const countResult = await client.query({ query: countSql, format: 'JSONEachRow' });
    const countDataFields = await countResult.json();
    return countDataFields.map(item => item.field) // Assuming the result is an array with a single object
}






module.exports = { clickhousefun }