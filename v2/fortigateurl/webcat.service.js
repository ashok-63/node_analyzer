const { db } = require("../../helper/helperService");
const { checkpolicy } = require("./fortigateurl.service");



async function webcat(data) {
    return new Promise(async (resolve, reject) => {
        checkpolicy(data.WebFilterName).then((checkpolicyresult) => {
            if (checkpolicyresult.length > 0) {
                var web_filter_mst_id = checkpolicyresult[0].id;
                deleteExistingWebCategoryEntries(web_filter_mst_id).then((deleteExistingPolicyResult) => {
                    updateWebCategoryEntries(data, web_filter_mst_id).then((updateploicesResult) => {
                        resolve(updateploicesResult)
                    }).catch((err) => {
                        reject(err)
                    });
                }).catch((err) => {
                    reject(err)
                });

            } else {
                reject({
                    status: true,
                    msg: "WebFilterName Not Found."
                })
            }
        }).catch((err) => {
            reject(err)
        });
    })
}

async function updateWebCategoryEntries(data, web_filter_mst_id) {
    return new Promise(async (resolve, reject) => {
        try {
            var entries = data.filters;
            const insertEntrySql = `
                INSERT INTO webcategory_entries 
                (
                    web_filter_mst_id,
                    action,
                    cat_id,
                    fw_id,
                    fw_log,
                    q_origin_key,
                    \`warn-duration\`,
                    \`warning-duration-type\`,
                    \`warning-prompt\`
                ) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            `;

            for (const entry of entries) {
                const filterPayload = {
                    web_filter_mst_id: web_filter_mst_id,
                    action: entry.action,
                    corpId: data.CorpID,
                    webFilterName: data.WebFilterName,
                    category: entry.category,
                    id: entry.id,
                    log: entry.log,
                    overrideReplaceMsg: entry["override-replacemsg"] || '',
                    qOriginKey: entry.q_origin_key,
                    warnDuration: entry["warn-duration"],
                    warningDurationType: entry["warning-duration-type"],
                    warningPrompt: entry["warning-prompt"]
                };

                await new Promise((resolveEntry, rejectEntry) => {
                    db.connection.query(
                        insertEntrySql,
                        [
                            filterPayload.web_filter_mst_id,
                            filterPayload.action,
                            filterPayload.category,
                            filterPayload.id,
                            filterPayload.log,
                            filterPayload.qOriginKey,
                            filterPayload.warnDuration,
                            filterPayload.warningDurationType,
                            filterPayload.warningPrompt
                        ],
                        (error, result) => {
                            if (error) {
                                console.error("Error inserting entry:", error);
                                return rejectEntry(error);
                            }
                            resolveEntry(result);
                        }
                    );
                });
            }
            resolve({ status: true, msg: "Success" });
        } catch (err) {
            console.log(err);
            reject({ status: false, msg: "Failed to update policies", error: err });
        }
    });
}




function deleteExistingWebCategoryEntries(web_filter_mst_id) {
    return new Promise((resolve, reject) => {
        let sql = `delete from webcategory_entries where web_filter_mst_id = ${web_filter_mst_id} `;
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

module.exports = { webcat }
