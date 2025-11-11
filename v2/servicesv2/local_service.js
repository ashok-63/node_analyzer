const { client } = require("../../helper/helperService");

function local(offset = 0, limit = 50, sortby = 'datetime', order = 'desc', startDate , endDate , CorpID = null ) {

    return new Promise(async (resolve, reject) => {
        try {
        
            let dataSql = `SELECT *  FROM local`;
            dataSql += ` where datetime BETWEEN '${startDate}' AND '${endDate}' `;
            if (CorpID  && CorpID !=' ') {
                dataSql += ` AND corp_id = '${CorpID}'`;
            }
            dataSql += ` ORDER BY ${sortby} ${order} LIMIT ${limit} OFFSET ${offset}`;

            let countSql = `SELECT COUNT(*) AS total FROM local`;
            countSql += ` where datetime BETWEEN '${startDate}' AND '${endDate}' `;

            if (CorpID  && CorpID !=' ') {
                countSql += ` AND corp_id = '${CorpID}'`;
            }

            const [dataResult,  totalCountResult] = await Promise.all([
                client.query({ query: dataSql, format: 'JSONEachRow' }).then(res => res.json()),
                client.query({ query: countSql, format: 'JSONEachRow' }).then(res => res.json()),
            ]);
            const totalCount = totalCountResult[0]?.total || 0;
            
            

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
            });

        } catch (error) {
            console.error('Query failed:', error);
            reject({
                status: false,
                msg: "error",
                error: error.message
            });
        }
    });
}


async function getfieldsName() {
    try {
        const result = await client.query({ query: `SHOW COLUMNS FROM local`, format: 'JSONEachRow' });
        const fields = await result.json();
        return fields.map(item => item.field);
    } catch (error) {
        console.error("Error in getfieldsName:", error);
        return [];
    }
}


module.exports = { local }    