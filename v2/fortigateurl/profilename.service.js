const { db } = require("../../helper/helperService");

async function profilename(data) {
    return new Promise(async (resolve, reject) => {
        const { profiles, CorpID, path, serial } = data;

        try {
            for (const profile of profiles) {
                const { WebFilterName, UrlFilterId, WebCategoryEnable } = profile;

                // Check if record exists
                const existing = await new Promise((res, rej) => {
                    db.connection.query(
                        `SELECT id FROM web_filter_master WHERE web_filt_name = ?`,
                        [WebFilterName, serial, CorpID],
                        (err, result) => {
                            if (err) return rej(err);
                            res(result && result.length > 0 ? result[0] : null);
                        }
                    );
                });

                if (existing) {
                    // Record exists → UPDATE
                    await new Promise((res, rej) => {
                        db.connection.query(
                            `UPDATE web_filter_master SET url_filt_tbl_id = ?, web_cat_status = ?, path = ? WHERE id = ?`,
                            [UrlFilterId, WebCategoryEnable, path, existing.id],
                            (err) => {
                                if (err) return rej(err);
                                res();
                            }
                        );
                    });
                } else {
                    // Record doesn't exist → INSERT
                    await new Promise((res, rej) => {
                        db.connection.query(
                            `INSERT INTO web_filter_master (web_filt_name, url_filt_tbl_id, web_cat_status, fn_serial, path, corp_id)
                             VALUES (?, ?, ?, ?, ?, ?)`,
                            [WebFilterName, UrlFilterId, WebCategoryEnable, serial, path, CorpID],
                            (err) => {
                                if (err) return rej(err);
                                res();
                            }
                        );
                    });
                }
            }
            resolve({ status: true, msg: "All profiles processed successfully." });
        } catch (error) {
            console.error("Error in profilename:", error);
            reject({ status: false, msg: "Error processing profiles", error });
        }
    });
}


function changewebcat(data) {
    return new Promise((resolve, reject) => {
        resolve({
            status : true,
            msg: "Success"
        })
    })
}


module.exports = { profilename, changewebcat }
