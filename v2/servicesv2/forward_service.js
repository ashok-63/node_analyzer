const { client } = require("../../helper/helperService");

function forward(offset = 0, limit = 50, sortby = 'datetime', order = 'desc', CorpID = null, startDate, endDate, filterData) {
    return new Promise(async (resolve, reject) => {
        try {
            // Build SQL for main data query
            let dataSql = `SELECT *  FROM forward `;
            dataSql += `Where datetime BETWEEN '${startDate}' AND '${endDate}' `;
            if (CorpID && CorpID != ' ') {
                dataSql += ` AND corp_id = '${CorpID}'`;
            }


            if (filterData) {
                if (filterData.proto && filterData.proto != ' ') {
                    dataSql += ` AND proto = '${filterData.proto}'`;
                }
                if (filterData.action && filterData.action != ' ') {
                    dataSql += ` AND action = '${filterData.action}'`;
                }

                if (filterData.srcip && filterData.srcip != ' ') {
                    dataSql += ` AND srcip = '${filterData.srcip}'`;
                }

                  if (filterData.srcname && filterData.srcname != ' ') {
                    dataSql += ` AND srcname = '${filterData.srcname}'`;
                }
            }

            dataSql += ` ORDER BY ${sortby} ${order} LIMIT ${limit} OFFSET ${offset} `;

            let protocol = `SELECT proto FROM forward`;
            if (CorpID && CorpID != ' ') {
                protocol += ` WHERE corp_id = '${CorpID}'`;
            }
            protocol += ` GROUP BY proto ORDER BY proto DESC`;


            let DstPort = `SELECT dstport FROM forward`;
            if (CorpID && CorpID != ' ') {
                DstPort += ` WHERE corp_id = '${CorpID}'`;
            }
            DstPort += ` GROUP BY dstport  ORDER BY dstport DESC`;



            let action = `SELECT "action" FROM forward `;
            if (CorpID && CorpID != ' ') {
                action += ` WHERE corp_id = '${CorpID}'`;
            }
            action += ` GROUP BY action  ORDER BY action DESC`;

            let srcipSQL = `SELECT srcip FROM forward `;
            if (CorpID && CorpID != ' ') {
                srcipSQL += ` WHERE corp_id = '${CorpID}'`;
            }
            srcipSQL += ` GROUP BY srcip  ORDER BY srcip DESC`;
            

            let srcnameSQL = `SELECT srcname FROM forward `;
            if (CorpID && CorpID != ' ') {
                srcnameSQL += ` WHERE corp_id = '${CorpID}'`;
            }
            srcnameSQL += ` GROUP BY srcname  ORDER BY srcname DESC`;


            


            let countSql = `SELECT COUNT(*) AS total FROM forward`;
            countSql += ` where datetime BETWEEN '${startDate}' AND '${endDate}' `;
            if (CorpID && CorpID != ' ') {
                countSql += ` And corp_id = '${CorpID}'`;
            }

            // Run all three queries in parallel
            const [dataResult, totalCountResult, protocoldata, DstPortdata, Actiondata, sourcedata,srcnamedata] = await Promise.all([
                client.query({ query: dataSql, format: 'JSONEachRow' }).then(res => res.json()),
                client.query({ query: countSql, format: 'JSONEachRow' }).then(res => res.json()),
                client.query({ query: protocol, format: 'JSONEachRow' }).then(res => res.json()),
                client.query({ query: DstPort, format: 'JSONEachRow' }).then(res => res.json()),
                client.query({ query: action, format: 'JSONEachRow' }).then(res => res.json()),
                client.query({ query: srcipSQL, format: 'JSONEachRow' }).then(res => res.json()),
                client.query({ query: srcnameSQL, format: 'JSONEachRow' }).then(res => res.json())
            ]);
            const totalCount = totalCountResult[0]?.total || 0;

            const proto = protocoldata.map(item => item.proto);
            const dstport = DstPortdata.map(item => item.dstport);
            const Action = Actiondata.map(item => item.action);
            const srcip = sourcedata.map(item => item.srcip);
                const srcname = srcnamedata.map(item => item.srcname);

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
                proto,
                dstport,
                Action,
                srcip,
                srcname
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
        const result = await client.query({ query: `SHOW COLUMNS FROM appctrl`, format: 'JSONEachRow' });
        const fields = await result.json();
        return fields.map(item => item.field);
    } catch (error) {
        console.error("Error in getfieldsName:", error);
        return [];
    }
}

module.exports = { forward }  