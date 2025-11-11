const { db, client } = require("../../helper/helperService");
const fs = require('fs').promises;
const path = require('path');
const { auditLog } = require("../AuditLogBook/audit_Log_Book");


function addWhiteListDomain(body, user ,corp_id ) {

    return new Promise(async (resolve, reject) => {
        try {
            const insertPromises = body.addWhiteListData.map(async (item) => {
                const domainValue = item.domain;
                const category_name = item.category_name;
                const cat_id = item.cat_id;
                var count = item.count;
                var ignore_client = item.ignore_client;
                var action = item.action;
                await client.insert({
                    table: 'white_list_domain',
                    format: 'JSONEachRow',
                    values: [
                        {
                            domain: domainValue,
                            category_name: category_name,
                            cat_id: cat_id,
                            updated_by: user,
                            created_by: user,
                            count: count,
                            ignore_client: ignore_client,
                            corp_id: corp_id,
                            action: action
                        }
                    ]
                });
                return true;
            });

            const result = await Promise.all(insertPromises);
            section = "Add Domian to Ignore list";
            var datarr = body.addWhiteListData
            datarr.forEach(obj => {
                obj.user_name = user;
                obj.section = section;
            });
            
            addDateToFile(corp_id || 'admin' , 'whitelist_domians_update_webfilter' , 'WebFilterExltime.txt'  ).then((addDateToFileresult) => {
                auditLog(datarr).then((auditLogresult) => {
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
    });
}

function doaminlist(offset, limit, sortby, order = 'desc') {
    return new Promise(async (resolve, reject) => {
        try {
            const sql = `SELECT * FROM white_list_domain order by ${sortby} ${order} LIMIT ${limit} OFFSET ${offset}`;
            const result = await client.query({ query: sql, format: 'JSONEachRow' });
            const data = await result.json();
            if (data.length > 0) {
                var totalCount = await getTotalCount();
            }
            resolve({ status: true, msg: "success", result: data, totalLength: totalCount, });
        } catch (error) {
            console.error('Query failed:', error);
            resolve({ status: false, msg: "error", result: error });
        }
    });
}


function getTotalCount() {
    return new Promise((resolve, reject) => {
        db.connection.query(`SELECT COUNT(*) AS total FROM white_list_domain`, (error, result) => {
            if (error) {
                console.error("Error in getTotalCount:", error);
                reject(0); // fallback to 0 if there's an error
            } else {
                resolve(result[0].total);
            }
        });
    });
}

function getWhitelistDomain() {
    return new Promise(async (resolve, reject) => {
        try {
            const sql = `SELECT * FROM white_list_domain`;
            const result = await client.query({ query: sql, format: 'JSONEachRow' });
            const data = await result.json();
            resolve({ status: true, msg: "success", result: data });
        } catch (error) {
            console.error('Query failed:', error);
            resolve({ status: false, msg: "error", result: error });
        }
    });
}


async function deleteWhiteListDomain(domains , CorpID) {
    try {
        domains.map(async (item) => {
            const deletquery = `DELETE FROM white_list_domain WHERE domain  = '${item}' `;
            const result = await client.command({
                query: deletquery, // Modify the condition as needed
            });
        });
       addDateToFile(CorpID || 'admin' , 'whitelist_domians_update_webfilter' , 'WebFilterExltime.txt' ).then((addDateToFileresult) => { 
       }).catch((err) => {
            console.log(err);
            
       });
        return { status: true, msg: "Success delete" }
    } catch (error) {
        console.error('Query failed:', error);
        return { status: false, msg: "error", result: error };
    }
}

async function addDateToFile(corp_id, folderName , fileName) {
    try {  
        const dirPath = path.join(`./v2`, folderName , corp_id);
        const filePath = path.join(dirPath, fileName);
        await fs.mkdir(dirPath, { recursive: true });
        var content = `${formatDate()}#npav#`;
        await fs.writeFile(filePath, content, 'utf8');        
        return { status: true, msg: "Success" }
    } catch (err) {
        console.error('Error:', err);
        return { status: false, msg: err }
    }
}

function formatDate() {
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const yy = String(now.getFullYear());
    const hh = String(now.getHours()).padStart(2, '0');
    const min = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    return `${dd}-${mm}-${yy} ${hh}:${min}:${ss}`;
}


module.exports = { addWhiteListDomain, getWhitelistDomain, doaminlist, deleteWhiteListDomain ,addDateToFile }