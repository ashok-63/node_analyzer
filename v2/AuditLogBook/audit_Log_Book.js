const { db } = require("../../helper/helperService");


function auditLog(data) {
    return new Promise((resolve, reject) => {

        const sql = `
            INSERT INTO syslogfortigate.auditlogbook
                ( 
                user, section, pol_name, pol_id,
                action, pol_type, clinet, domain,
                npaction, reason, srcip, status,
                created_at, update_at, updated_by, corp_id ,category_name , cat_id, ignore_client,pol_profile
                )
                VALUES ?
              `;

        const values = data.map(item => [
            item.user_name || null,
            item.section || null,
            item.policy || null,
            item.pol_id || null,
            item.action || null,
            item.pol_type || null,
            item.clinet || null,
            item.domain || null,
            item.npaction || null,
            item.reason || null,
            item.srcip || null,
            item.status || null,
            new Date(),
            item.update_at || null,
            item.updated_by || null,
            item.corp_id || 'admin',
            item.category_name || null,
            item.cat_id || null,
            item.ignore_client || null,
            item.pol_profile || null,
        ]);
        db.connection.query(sql, [values], (err, result) => {
            if (err) {
                console.log(err);
                reject(err);
            }
            resolve(result);
        });
    });
}


module.exports = { auditLog }    