
const { client, db } = require("../../helper/helperService");

async function ignoredomians(body, corp_id) {
    try {
        console.log("body====");
        console.log(body.days);
        
     const daysCount = body.days == 1 ? 1 : body.days == 15 ? 15 : 30;

        const tableMap = {
            "1": "mv_hostname_summary_7days",
            "15": "mv_hostname_summary_15days",
            "30": "mv_hostname_summary_1month"
        };
        const tableName = tableMap[daysCount];

        // let ignoreQuery = `
        //     SELECT * FROM ${tableName} 
        //     WHERE domain NOT IN (SELECT domain FROM white_list_domain)  
        //     AND action='${body.action}'
        // `;


        let ignoreQuery = ` SELECT count,   domain, category_name, cat_id, corp_id , action FROM (
                            SELECT *, ROW_NUMBER() OVER (PARTITION BY domain ORDER BY count DESC) AS rn  FROM ${tableName}
                            WHERE domain NOT IN (SELECT domain FROM white_list_domain)
                            AND action='${body.action}' ${corp_id && corp_id !== ' ' ? `AND corp_id='${corp_id}'` : ''} ) sub
                            WHERE sub.rn = 1 ORDER BY ${body.sortby} ${body.order} LIMIT ${body.limit} OFFSET ${body.offset} `;

                         
                            

        const notApprovedCountQuery = `
            SELECT COUNT(*) AS count FROM ${tableName} 
            WHERE domain NOT IN (SELECT domain FROM white_list_domain) `;

        let action = `SELECT action FROM ${tableName} GROUP BY action`
        const [notApprovedData, notApprovedCount, notApprovedAction] = await Promise.all([
            client.query({ query: ignoreQuery, format: 'JSON' }).then(r => r.json()),
            client.query({ query: notApprovedCountQuery, format: 'JSON' }).then(r => r.json()),
            client.query({ query: action, format: 'JSON' }).then(r => r.json())
        ]);

        // Get the policies
        const policies = await getWebFilterPolicies();
        return {
            notApproved: {
                data: notApprovedData.data,
                total: notApprovedCount.data[0].count,
                policy: policies,
                action: notApprovedAction.data
            }
        };
    } catch (error) {
        console.error("Error in ignoredomians function:", error);
        if (error.code === '47') {
            return {
                notApproved: {
                    data: [],
                    total: 0
                }
            };
        }
        return { error: "An unexpected error occurred" };
    }
}



function domaincount(body, corp_id) {
    return new Promise(async (resolve, reject) => {
        let last7dayssql = `SELECT count(hostname) as count FROM webv2 WHERE hostname = '${body}'`;
        let last30dayssql = `SELECT count(hostname) as count FROM webv2 WHERE hostname = '${body}' `;
        if (corp_id && corp_id != ' ') {
            last7dayssql += ` AND corp_id = '${corp_id}' `
            last30dayssql += `AND corp_id = '${corp_id}' `
        }
        last7dayssql += `  AND datetime >= NOW() - INTERVAL 7 DAY`
        last30dayssql += `  AND datetime >= NOW() - INTERVAL 30 DAY`
        const [last7days, last30days] = await Promise.all([
            client.query({ query: last7dayssql, format: 'JSON' }).then(r => r.json()),
            client.query({ query: last30dayssql, format: 'JSON' }).then(r => r.json()),
        ]);
        resolve({
            status: true,
            msg: "success",
            last7dayscount: last7days.data[0].count,
            last30dayscount: last30days.data[0].count,
        })
    })
}


function getWebFilterPolicies() {
    return new Promise((resolve, reject) => {
        const sql = `SELECT web_filt_name , url_filt_tbl_id FROM web_filter_master WHERE url_filt_tbl_id != 0`;
        db.connection.query(sql, (error, result) => {
            if (error) {
                return reject("Error fetching web filter policies: " + error);
            }
            resolve(result);
        });
    });
};

module.exports = { ignoredomians, domaincount }

