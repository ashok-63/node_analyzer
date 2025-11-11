const { db } = require("../../helper/helperService");
const { auditLog } = require("../AuditLogBook/audit_Log_Book");

async function policysettings(data, CorpID, user_name) {
    return new Promise((resolve, reject) => {
        geturlFilterId(data.policy).then((geturlFilterIdresult) => {
            url_filt_tbl_id = geturlFilterIdresult.url_filt_tbl_id;
            getuserDetails(CorpID).then((result) => {
                if (CorpID) {
                    data.corp_id = CorpID;
                }
                data.user_name = user_name;
                data.section = "Policy Settings allow or block Domain";
                var dataarr = [data];
                var sql = `INSERT INTO policyDetails (domain, user_domain, policy, reason, type, src_ip, computer_name, created_at, created_by, updated_at, corp_id , action , status) VALUES (? ,?, ?, ?, ?, ?, ?, now(), ?, now(), ? , ? , ? )`;
                const { domain, policy, reason, type, srcip, computerName, action, userDomain, status } = data;
                const params = [domain, userDomain, policy, reason, type, srcip, computerName || '', result[0].id, CorpID, action, status];
                db.connection.query(sql, params, (err, result) => {
                    if (err) {
                        console.error('Insert failed:', err);
                        reject({
                            status: false,
                            msg: "Something Went Wrong.",
                            error: err
                        });
                    }
                    auditLog(dataarr).then((auditLogresult) => {
                        resolve({
                            status: true,
                            msg: "Success.",
                            pol_id: result.insertId,
                            url_filt_tbl_id: url_filt_tbl_id
                        });
                    }).catch((err) => {
                        reject(err)
                    });
                });
            }).catch((err) => {
                reject(err)
            });
        }).catch((err) => {
            reject(err)
        });



    })
}



function getuserDetails(corp_id) {
    return new Promise((resolve, reject) => {
        let getuserquery = 'SELECT * FROM users where corpID = ?';
        db.connection.query(getuserquery, [corp_id], (error, getuserqueryresult) => {
            if (error) {
                reject({ status: false, message: "User not found." });
            } else {
                if (getuserqueryresult.length > 0) {
                    resolve(getuserqueryresult);
                } else {
                    reject({ status: false, message: "User not found." });
                }
            }
        });
    });
}



// updatePolicyStatus('true', "Poloicy Applies Succesfully" , 'dns.google');
function updatePolicyStatus(policy_id, description) {
    return new Promise((resolve, reject) => {
        var updateQuery = ` UPDATE policyDetails SET description = ?, updated_at = now() WHERE id = ? `;

        db.connection.query(updateQuery, [description, policy_id], (error, result) => {
            if (error) {
                console.error("Update failed:", error);
                return reject({ status: false, message: "Update failed.", error });
            } else {
                resolve({ status: true, message: "Policy updated successfully.", result });
            }
        });
    });
}




function geturlFilterId(policy, CorpID) {
    return new Promise((resolve, reject) => {
        let geturlFilterIdquery = `SELECT url_filt_tbl_id  , id FROM web_filter_master where web_filt_name = ? `;
        if (CorpID && CorpID != ' ') {
            geturlFilterIdquery += ` AND corp_id='${CorpID}'`
        }
        db.connection.query(geturlFilterIdquery, [policy], (error, geturlFilterIdqueryresult) => {
            if (error) {

                reject({ status: false, message: "Data not found." });
            } else {
                if (geturlFilterIdqueryresult.length > 0) {
                    resolve({
                        status: true,
                        url_filt_tbl_id: geturlFilterIdqueryresult[0].url_filt_tbl_id,
                        id: geturlFilterIdqueryresult[0].id
                    });
                } else {
                    resolve(0);
                }
            }
        });
    });
}


module.exports = { policysettings, updatePolicyStatus, geturlFilterId };