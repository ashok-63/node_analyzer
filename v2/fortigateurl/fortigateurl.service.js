const { db } = require("../../helper/helperService");

async function foritiData(data) {
    return new Promise(async (resolve, reject) => {
        checkpolicy(data.WebFilterName).then(async (result) => {
            if (result.length > 0) {
                var policyid = result[0].id;
                deleteExistingPolicy(policyid).then((deleteExistingPolicyResult) => {
                    updateUrlFilterEntries(data, policyid).then((updateploicesResult) => {
                        resolve(updateploicesResult)
                    }).catch((err) => {
                        reject(err)
                    });
                }).catch((err) => {
                    reject(err)
                });
            } else {
                resolve({
                    status: true,
                    msg: "URL filter Name Not Found"
                })
            }
        }).catch((err) => {
            reject(err)
        });
    })
}

function checkpolicy(policyName) {
    return new Promise((resolve, reject) => {
        let sql = ` SELECT * FROM web_filter_master where web_filt_name = '${policyName}'; `
        db.connection.query(sql, (error, result) => {
            if (error) {
                console.error("Error inserting policy:", error);
                reject(error);
            }
            resolve(result);
        }
        );

    })
}



function deleteExistingPolicy(policyId) {
    return new Promise((resolve, reject) => {
        let sql = `delete from url_filter_entries where policy_id = ${policyId} `;
        db.connection.query(sql, (error, result) => {
            if (error) {
                console.error("Error inserting policy:", error);
                reject(error);
            }
            resolve(result);
        }
        );

    })
}

function updateUrlFilterEntries(data, policyId) {
    return new Promise(async (resolve, reject) => {
        const insertEntrySql = `INSERT INTO url_filter_entries 
                (action, antiphish_action, dns_address_family, exempt, referrer_host, status, type, url, web_proxy_profile, policy_id,fw_rc_id) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
        var entries = data.results[0].entries
        for (const entry of entries) {
            const {
                action,
                ['antiphish-action']: antiphishAction,
                ['dns-address-family']: dnsAddressFamily,
                exempt,
                ['referrer-host']: referrerHost,
                status,
                type,
                url,
                ['web-proxy-profile']: webProxyProfile,
                id
            } = entry;

            var result = await new Promise((resolve, reject) => {
                db.connection.query(
                    insertEntrySql,
                    [
                        action,
                        antiphishAction,
                        dnsAddressFamily,
                        exempt,
                        referrerHost,
                        status,
                        type,
                        url,
                        webProxyProfile,
                        policyId,
                        id
                    ],
                    (error, result) => {
                        if (error) {
                            console.error("Error inserting entry:", error);
                            return reject(error);
                        }
                        resolve(result);
                    }
                );
            });
        }
        if (result) {
            resolve({ status: true, msg: "Success" })
        }
    })
}




/*

async function foritiData(data) {
    const { WebFilterName, UrlFilterId, name, serial, path, results , CorpID } = data;
    // Validate input
    if (!results || !Array.isArray(results) || results.length === 0 || !results[0].entries) {
        console.error("Invalid or missing 'results' or 'entries' data.");
        return { status: false, msg: "Something went wrong" };
    }

    const insertPolicySql = `
        INSERT INTO web_filter_master 
        (web_filt_name, url_filt_tbl_id, url_filt_name, fn_serial, path , corp_id) 
        VALUES (?, ?, ?, ?, ? ,? )
    `;

    try {
        const policyResult = await new Promise((resolve, reject) => {
            db.connection.query( insertPolicySql, [WebFilterName, UrlFilterId, name, serial, path , CorpID ], (error, result) => {
                    if (error) {
                        console.error("Error inserting policy:", error);
                        return reject(error);
                    }
                    resolve(result);
                }
            );
        });

        const policyId = policyResult.insertId;
        const entries = results[0].entries;

        const insertEntrySql = `
            INSERT INTO url_filter_entries 
            (action, antiphish_action, dns_address_family, exempt, referrer_host, status, type, url, web_proxy_profile, policy_id) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        for (const entry of entries) {
            const {
                action,
                ['antiphish-action']: antiphishAction,
                ['dns-address-family']: dnsAddressFamily,
                exempt,
                ['referrer-host']: referrerHost,
                status,
                type,
                url,
                ['web-proxy-profile']: webProxyProfile
            } = entry;

            await new Promise((resolve, reject) => {
                db.connection.query(
                    insertEntrySql,
                    [
                        action,
                        antiphishAction,
                        dnsAddressFamily,
                        exempt,
                        referrerHost,
                        status,
                        type,
                        url,
                        webProxyProfile,
                        policyId
                    ],
                    (error, result) => {
                        if (error) {
                            console.error("Error inserting entry:", error);
                            return reject(error);
                        }
                        resolve(result.insertId);
                    }
                );
            });
        }

        // If everything succeeded
        return { status: true, msg: "Success" };

    } catch (error) {
        console.error("Error during data insertion:", error);
        return { status: false, msg: "Something went wrong" };
    }
}


*/

module.exports = { foritiData, checkpolicy }
