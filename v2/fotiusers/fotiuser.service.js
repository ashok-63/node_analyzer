const { db } = require("../../helper/helperService");
const { geturlFilterId } = require("../policy/policy.service");



function fotiuserSettings(id) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM url_filter_entries WHERE policy_id = ?`;
        let action = `SELECT action FROM url_filter_entries WHERE policy_id = ? group by action`
        db.connection.query(sql, [id], (err, result) => {
            if (err) {
                console.error('Database error in fotiuserSettings:', err);
                reject({
                    status: false,
                    msg: 'Something Went Wrong',
                    error: err
                });
            }


            db.connection.query(action, [id], (err, resultaction) => {
                if (err) {
                    console.error('Database error in fotiuserSettings:', err);
                    reject({
                        status: false,
                        msg: 'Something Went Wrong',
                        error: err
                    });
                }


                const action = resultaction.map(item => item.action);
                resolve({
                    status: true,
                    msg: 'Success',
                    result: result,
                    action
                });
            });
        });
    });
}


function fotiuser(CorpID) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT wfm.*,
                    ( SELECT COUNT(*) FROM url_filter_entries ufe WHERE ufe.policy_id = wfm.id ) AS url_filter_count,
                    ( SELECT COUNT(*) FROM webcategory_entries wce WHERE wce.web_filter_mst_id = wfm.id ) AS webcategory_count
                    FROM  web_filter_master wfm `;

        if (CorpID && CorpID != ' ') {
            sql += ` WHERE wfm.corp_id = '${CorpID}'`;
        }

        let count = `SELECT count(*) as total from web_filter_master`
          if (CorpID && CorpID != ' ') {
            count += ` WHERE corp_id = '${CorpID}'`;
        }
        
        db.connection.query(sql, (err, result) => {
            if (err) {
                console.error('Database error in fotiuser:', err);
                reject({
                    status: false,
                    msg: 'Something Went Wrong',
                    error: err
                });
            }
            db.connection.query(count, (err, countResult) => {
                if (err) {
                    reject({
                        status: false,
                        msg: 'Something Went Wrong',
                        error: err
                    });
                }

                const totalCount = countResult[0]?.total ?? 0;
                resolve({
                    status: true,
                    msg: 'Success',
                    result: result,
                    totalCount
                });
            });
        });
    });
}


function policyFilter(body, CorpID) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM url_filter_entries where action='${body.action}' ;`;

        if (CorpID && CorpID != ' ') {
            dataSql += ` AND corp_id = '${CorpID}'`;
        }
        db.connection.query(sql, (err, result) => {
            if (err) {
                console.error('Database error in fotiuser:', err);
                reject({
                    status: false,
                    msg: 'Something Went Wrong',
                    error: err
                });
            }
            resolve({
                status: true,
                msg: 'Success',
                result: result
            });
        });
    });
}


function webPolicy(profile, CorpID) {
    return new Promise((resolve, reject) => {
        geturlFilterId(profile, CorpID).then((geturlFilterIdresult) => {
            fotiuserSettings(geturlFilterIdresult.id).then((fotiuserSettingsresult) => {
                resolve({
                    status: true,
                    msg: "Success",
                    url_filt_tbl_id: geturlFilterIdresult.url_filt_tbl_id,
                    result: fotiuserSettingsresult.result
                })
            }).catch((err) => {
                reject({
                    statu: false,
                    msg: "Something weent Wrong."
                })
            });
        }).catch((err) => {
                console.log(err);
                
        });
    });
}



function deletewebPolicy(data) {
    return new Promise((resolve, reject) => {
        deletpolicyQury = `delete FROM  url_filter_entries where id = ? `
        db.connection.query(deletpolicyQury, [data.id], (error, deletpolicyQuryresult) => {
            if (error) {
                reject({ status: false, message: "Data not found." });
            } else {
                if (deletpolicyQuryresult) {
                    resolve({
                        status: true,
                        msg: "Success"
                    });
                } else {
                    resolve({
                        status: false,
                        msg: "Something Went Wrong."
                    });
                }
            }
        });
    });
}


function webCategory(offset = 0, limit = 50, sortby = 'fcat.cat_name', order = 'ASC', web_filter_mst_id) {
    return new Promise((resolve, reject) => {
        sql = ` SELECT wf.web_filter_mst_id, fc.cat_id, fc.cat_name, COALESCE(wce.action, fc.action) AS action, wce.fw_id FROM
                ( SELECT DISTINCT web_filter_mst_id FROM webcategory_entries WHERE web_filter_mst_id = ${web_filter_mst_id} ) AS wf
                    CROSS JOIN fortig_categories AS fc
                    LEFT JOIN ( SELECT web_filter_mst_id, cat_id, MAX(action) AS action, MAX(fw_id) AS fw_id FROM webcategory_entries
                    WHERE cat_id IS NOT NULL AND web_filter_mst_id = ${web_filter_mst_id}
                    GROUP BY web_filter_mst_id, cat_id ) AS wce
                    ON wf.web_filter_mst_id = wce.web_filter_mst_id 
                    AND fc.cat_id = wce.cat_id ORDER BY wf.web_filter_mst_id, fc.cat_id;`;

        db.connection.query(sql, (err, result) => {
            if (err) {
                console.error('Database error in fotiuser:', err);
                reject({
                    status: false,
                    msg: 'Something Went Wrong',
                    error: err
                });
            }
            resolve({
                status: true,
                msg: 'Success',
                result: result
            });
        });
    });
}

module.exports = { fotiuser, fotiuserSettings, policyFilter, webPolicy, deletewebPolicy, webCategory }    