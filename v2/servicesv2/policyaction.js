const { db } = require("../../helper/helperService");


function policyactions(body, CorpID, user_name) {
    return new Promise((resolve, reject) => {
        const sql = `INSERT INTO webfilterpolicyactionsv2 (user, action, domain, catname, catid, corpid, policyname, comments) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
        db.connection.query(sql, [user_name, body.action, body.domain, body.category_name, body.cat_id, CorpID, body.policyname, body.comment], (error, result) => {
            if (error) {  
                reject({
                    status: false,
                    msg: "Something went wrong"
                });
            } else {
                resolve({
                    status: true,
                    msg: "Data added successfully"
                });
            }
        });
    });
}


module.exports = { policyactions }