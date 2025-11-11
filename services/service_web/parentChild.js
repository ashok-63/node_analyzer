const { client } = require("../../helper/helperService");

async function getTotalCount() {
    try {
        const countSql = `SELECT COUNT(*) AS total FROM ParentChild_for1PCv1`;
        const countResult = await client.query({ query: countSql, format: 'JSONEachRow' });
        const countData = await countResult.json();
        return countData[0].total;
    } catch (error) {
        return error;
    } // Assuming the result is an array with a single object
}

function parentChild(offset, limit, sortby, order = 'desc') {
    return new Promise(async (resolve, reject) => {
        try {
            const sql = `SELECT * FROM ParentChild_for1PCv1 order by ${sortby} ${order} LIMIT   ${limit} OFFSET ${offset}`;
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
    const countSql = `SHOW COLUMNS FROM ParentChild_for1PCv1`;
    const countResult = await client.query({ query: countSql, format: 'JSONEachRow' });
    const countDataFields = await countResult.json();
    return countDataFields.map(item => item.field) // Assuming the result is an array with a single object
}



module.exports = { parentChild }    