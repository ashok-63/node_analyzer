const { client } = require("../../helper/helperService");

function session_lockunlock(offset = 0, limit = 50, sortby = 'datetime', order = 'desc', startDate , endDate , CorpID = null ) {

    return new Promise(async (resolve, reject) => {
        try {

            let dataSql=`select * from session_lockunlock order by ${sortby} ${order} limit ${limit} offset ${offset}`
             let countSql=`select count(*) as total from session_lockunlock`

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
        const result = await client.query({ query: `SHOW COLUMNS FROM session_lockunlock`, format: 'JSONEachRow' });
        const fields = await result.json();
        return fields.map(item => item.field);
    } catch (error) {
        console.error("Error in getfieldsName:", error);
        return [];
    }
}


module.exports = { session_lockunlock }    