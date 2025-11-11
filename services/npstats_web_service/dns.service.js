const { client } = require("../../helper/helperService");

function dns(offset = 0, limit = 50, sortby = 'datetime', order = 'desc', CorpID = null , startDate , endDate,filterData) {
return new Promise(async (resolve, reject) => {
        try {
            // Build SQL for main data query
            let dataSql = `SELECT *  FROM dnsv2 `;
            dataSql += `Where datetime BETWEEN '${startDate}' AND '${endDate}' `;
            if (CorpID  && CorpID !=' ') {
                dataSql += ` AND corp_id = '${CorpID}'`;
            }

             if (filterData) {
                if (filterData.eventtype && filterData.eventtype != ' ') {
                    dataSql += ` AND eventtype = '${filterData.eventtype}'`;
                }
                if (filterData.qtype && filterData.qtype != ' ') {
                    dataSql += ` AND qtype = '${filterData.qtype}'`;
                }
            }

             dataSql += ` ORDER BY ${sortby} ${order} LIMIT ${limit} OFFSET ${offset} `;
        
            let countSql = `SELECT COUNT(*) AS total FROM dnsv2`;
            countSql += ` where datetime BETWEEN '${startDate}' AND '${endDate}' `;

           if (CorpID  && CorpID !=' ') {
                countSql += ` And corp_id = '${CorpID}'`;
            }

            let qtype = `SELECT qtype FROM dnsv2`;
            if (CorpID  && CorpID !=' ') {
                qtype += ` where corp_id = '${CorpID}'`;
            }
            qtype += ` GROUP BY qtype ORDER BY qtype DESC`;
        
            
            const [dataResult, totalCountResult,qtypedata] = await Promise.all([
                client.query({ query: dataSql, format: 'JSONEachRow' }).then(res => res.json()),
                client.query({ query: countSql, format: 'JSONEachRow' }).then(res => res.json()),
                client.query({ query: qtype, format: 'JSONEachRow' }).then(res => res.json()),
            ]);
            const totalCount = totalCountResult[0]?.total || 0;
            
            let fieldsName = [];
            if (dataResult.length > 0) {
                fieldsName = Object.keys(dataResult[0]);
            } else {
                fieldsName = await getfieldsName();
            } 

             const Qtype = qtypedata.map(item => item.qtype);
            resolve({
                status: true,
                msg: "success",
                fieldsName,
                totalLength: totalCount,
                result: dataResult,
                Qtype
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
        const result = await client.query({ query: `SHOW COLUMNS FROM dnsv2`, format: 'JSONEachRow' });
        const fields = await result.json();
        return fields.map(item => item.field);
    } catch (error) {
        console.error("Error in getfieldsName:", error);
        return [];
    }
}

module.exports = { dns }  