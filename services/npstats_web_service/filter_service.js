// const {  client } = require("../../helper/helperService");


// function filterWebV2(body, CorpID) {
//     return new Promise(async (resolve, reject) => {
//         try {
//             let sql = `SELECT datetime, computername, hostname, url, srcip, dstip, profile, policyid, eventtype, sentbyte, rcvdbyte, cat, category_name, macid, corp_id, dstcountry, dstport, service, direction, msg, action FROM webv2`;
//             const conditions = [];

//             // Check if computername is provided
//             if (body.computername) {
//                 conditions.push(`computername='${body.computername}'`);
//             }

//             // Check if action is provided
//             if (body.action) {
//                 conditions.push(`action='${body.action}'`);
//             }

//              if (body.srcip) {
//                 conditions.push(`srcip='${body.srcip}'`);
//             }
//             // Check if CorpID is provided
//             if (CorpID  && CorpID !=' ') {
//                 conditions.push(`corp_id='${CorpID}'`);
//             }

//             // Date range filter
//             if (body.start && body.end) {
//                 conditions.push(`date(created_at) BETWEEN '${body.start}' AND '${body.end}' `);
//             }

//             // Combine conditions with AND
//             if (conditions.length > 0) {
//                 sql += ` WHERE ${conditions.join(' AND ')}`;
//             }
//             sql += ` LIMIT 200`;

//             console.log("sql=====");
//             console.log(sql);
            
//             const result = await client.query({ query: sql, format: 'JSONEachRow' });       
//             const data = await result.json();
//             // Resolve with the result data
//             resolve({ status: true, msg: "success", data });
//         } catch (error) {
//             console.log("error===================");
//             console.log(error);
            
//             console.error('Query failed:', error);
//             reject({ status: false, msg: "error", result: error });
//         }
//     });
// }





module.exports = {
    // filterWebV2
}