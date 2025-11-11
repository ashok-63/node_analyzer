
const { client } = require("../../helper/helperService");
const { auditLog } = require("../AuditLogBook/audit_Log_Book");
const { addDateToFile } = require("./whitelistDomain");

async function dnsDomain(body, corp_id) {
    try {
        const ids = body.days == 1 ? 1 : 30;
        const tableMap = {
            "1": "mv_dns_all",
            "30": "mv_dns_1month"
        };
        const tableName = tableMap[ids];
        // var dnsDomain = `SELECT * From ${tableName} WHERE domain NOT IN (SELECT domain FROM dns_white_list_domain) AND  action='${body.action}'`;
        // if (corp_id && corp_id != ' ') {
        //     dnsDomain += ` AND corp_id='${corp_id}'`
        // }
        // dnsDomain += ` order by ${body.sortby} ${body.order} LIMIT ${body.limit} OFFSET ${body.offset}`;


        var dnsDomain = `  SELECT domain, domain_count, action, corp_id
                            FROM ( SELECT *, ROW_NUMBER() OVER (PARTITION BY domain ORDER BY domain_count DESC) AS rn
                            FROM ${tableName} WHERE domain NOT IN (SELECT domain FROM dns_white_list_domain)
                            AND action='${body.action}' ${corp_id && corp_id !== ' ' ? `AND corp_id='${corp_id}'` : ''} ) sub
                            WHERE sub.rn = 1 ORDER BY domain_count DESC LIMIT ${body.limit} OFFSET ${body.offset} `;

        const dnsDomainCountQuery = `SELECT count(*) AS count FROM ${tableName} ;`;
        const [dnsDomainData, dnsDomainCount] = await Promise.all([
            client.query({ query: dnsDomain, format: 'JSON' }).then(r => r.json()),
            client.query({ query: dnsDomainCountQuery, format: 'JSON' }).then(r => r.json()),
        ]);
        return {
            dnsDomain: {
                data: dnsDomainData.data,
                total: dnsDomainCount.data[0].count,
            }
        };
    } catch (error) {
        if (error.code == '47') {
            return {
                dnsDomain: {
                    data: [],
                    total: 0,
                }
            };
        }
        return error;
    }
}


function dnsdomainadd(body, corp_id, user) {
    return new Promise(async (resolve, reject) => {
        try {
            const insertPromises = body.addDnsWhiteListData.map(async (item) => {
                var domain_count = item.domain_count;
                var ignore_client = item.ignore_client;
                var action = item.action;
                var domain = item.domain;

                await client.insert({
                    table: 'dns_white_list_domain',
                    format: 'JSONEachRow',
                    values: [
                        {
                            domain: domain,
                            count: domain_count,
                            ignore_client: ignore_client,
                            corp_id: corp_id,
                            action: action
                        }
                    ]
                });
                return true;
            });

            const result = await Promise.all(insertPromises);
            section = "Add DNS Domian to Ignore list";
            var datarr = body.addDnsWhiteListData
            datarr.forEach(obj => {
                obj.user_name = user;
                obj.section = section;
            });
            var datarr = body.addDnsWhiteListData;
            addDateToFile(corp_id || 'admin', 'whitelist_domians_update_DNS', 'dnsUpdayteTime.txt').then((addDateToFileresult) => {
                console.log("addDateToFileresult========");
                console.log(addDateToFileresult);

                auditLog(datarr).then(async (auditLogresult) => {
                    await new Promise(resolve => setTimeout(resolve, 2000));
                    resolve({
                        status: true,
                        msg: "Success"
                    });
                }).catch((err) => {
                    resolve({
                        status: false,
                        msg: err
                    })
                });
            }).catch((err) => {
                reject({
                    status: false,
                    msg: err
                })
            });
        } catch (error) {
            console.error("Insert error:", error);
            const isDuplicate = error.message && error.message.includes('Code: 457');
            reject({
                status: false,
                msg: isDuplicate ? "Duplicate Entry" : "Something Went Wrong"
            });
        }
    })
}


function getDnsDoamins(body, corp_id) {
    return new Promise(async (resolve, reject) => {
        try {
            let approvedQuery;
            if (body.action && body.action.trim() !== '') {
                approvedQuery = `SELECT * FROM dns_white_list_domain WHERE action='${body.action}'`;
            } else {
                approvedQuery = `SELECT * FROM dns_white_list_domain`;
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

            let countSql = `SELECT COUNT(*) AS total FROM dns_white_list_domain`;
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



async function deleteDnsIgnoredDomain(domains, CorpID) {
    try {
        domains.map(async (item) => {
            var deletquery = `DELETE FROM dns_white_list_domain WHERE domain  = '${item}'  `;
            var result = await client.command({
                query: deletquery,
            });  
        });
        addDateToFile(CorpID || 'admin', 'whitelist_domians_update_DNS', 'dnsUpdayteTime.txt');
        await new Promise(resolve => setTimeout(resolve, 2000));
        return { status: true, msg: "Success delete" }
    } catch (error) {
        console.error('Query failed:', error);
        return { status: false, msg: "error", result: error };
    }
}

function dnsdomaincount(body, corp_id) {
    return new Promise(async (resolve, reject) => {
        let last7dayssql = `SELECT count(qname) as count FROM dnsv2 WHERE qname = '${body}'`;
        let last30dayssql = `SELECT count(qname) as count FROM dnsv2 WHERE qname = '${body}' `;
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




function updatednsdoamins(body , corp_id) {
    return new Promise(async (resolve, reject) => {
        try {
            let updateData = `ALTER TABLE dns_white_list_domain  UPDATE ignore_client ='${body.ignore_client}' WHERE domain = '${body.domain}'`;
            client.query({ query: updateData, format: 'JSONEachRow' }).then(res => res.json()),
                addDateToFile(corp_id || 'admin', 'whitelist_domians_update_DNS', 'dnsUpdayteTime.txt').then(async (addDateToFileresult) => {
                    console.log("addDateToFileresult");
                    console.log(addDateToFileresult);
                    
                    await new Promise(resolve => setTimeout(resolve, 2000));
                    resolve({
                        status: true,
                        msg: "success"
                    })
                }).catch((err) => {
                    reject({
                        status: false,
                        msg: err
                    })
                });
        } catch (error) {
            console.error("Error executing query:", error);
            reject(error);
        }

    });
}
module.exports = { dnsDomain, dnsdomainadd, getDnsDoamins, deleteDnsIgnoredDomain, dnsdomaincount, updatednsdoamins }  