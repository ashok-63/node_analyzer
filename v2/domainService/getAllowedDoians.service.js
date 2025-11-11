
const { client } = require("../../helper/helperService");

function getApprovedDoamins(body, corp_id) {
    return new Promise(async (resolve, reject) => {
        // Build the query string
        // let approvedQuery = `SELECT * FROM white_list_domain WHERE action='${body.action}'`;
        // if (corp_id && corp_id.trim() !== '') {
        //     approvedQuery += ` AND corp_id='${corp_id}'`;
        // }
        // approvedQuery += ` order by ${body.sortby} ${body.order} LIMIT ${body.limit} OFFSET ${body.offset}`;

        // client.query({ query: approvedQuery, format: 'JSON' })
        //     .then(response => response.json())  // Assuming response.json() is needed for parsing JSON
        //     .then(data => {
        //         resolve({
        //             status: true,
        //             msg: "Success",
        //             approved: data.data
        //         }); 
        //     })
        //     .catch(error => {
        //         // If there’s an error with the query, reject the promise
        //         console.error("Error executing query:", error);
        //         reject(error);
        //     });

        try {
            let approvedQuery;
            if (body.action && body.action.trim() !== '') {
                approvedQuery = `SELECT * FROM white_list_domain WHERE action='${body.action}'`;
            } else {
                approvedQuery = `SELECT * FROM white_list_domain`;
            }

            if (corp_id && corp_id.trim() !== '') {
                
                if (!approvedQuery.includes('WHERE')) {
                    approvedQuery += ` WHERE corp_id='${corp_id}'`;
                } else {
                    approvedQuery += ` AND corp_id='${corp_id}'`;
                }
            }

            // Append sorting, limit, and offset
            approvedQuery += ` ORDER BY ${body.sortby} ${body.order} LIMIT ${body.limit} OFFSET ${body.offset}`;

            console.log('approvedQuery');
            console.log(approvedQuery);



            let countSql = `SELECT COUNT(*) AS total FROM white_list_domain`;

            const [data, totalCountResult] = await Promise.all([
                client.query({ query: approvedQuery, format: 'JSONEachRow' }).then(res => res.json()),
                client.query({ query: countSql, format: 'JSONEachRow' }).then(res => res.json()),

            ]);
            const totalCount = totalCountResult[0]?.total || 0;
            resolve({
                status: true,
                msg: "Success",
                approved: data,
                totalLength: totalCount,
            })
        } catch (error) {
            console.error("Error executing query:", error);
            reject(error);
        }
    });
}



function updatewebfilterdoamins(body) {
    return new Promise(async (resolve, reject) => {
        try {

            let updateData= `ALTER TABLE white_list_domain  UPDATE ignore_client ='${body.ignore_client}' WHERE domain = '${body.domain}'`; 

                client.query({ query: updateData, format: 'JSONEachRow' }).then(res => res.json()),
        
            resolve({
                status: true,
                msg: "Succes",
            })
        } catch (error) {
            console.error("Error executing query:", error);
            reject(error);
        }
    });
}

module.exports = { getApprovedDoamins ,updatewebfilterdoamins}  