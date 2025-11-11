const { db, client } = require("../../helper/helperService");


async function addDeptName(req) {
    return new Promise((resolve, reject) => {
        const { dpt_name } = req.body;
        const addDeptName = `INSERT INTO dept_group_name(dpt_name) VALUES (?)`;
        db.connection.query(addDeptName, [dpt_name], (error, result) => {
            if (error) {
                console.error('Query failed:', error);
                reject({
                    status: false,
                    msg: "Something Went Wrong"
                })
            }else{
                resolve({
                    status: true,
                    msg: "Success",
                })
            }

        })
    })
}


async function getDept() {
    return new Promise((resolve, reject) => {
        const getDept = `select * from dept_group_name`;
        db.connection.query(getDept, (error, result) => {
            if (error) {
                console.error('Query failed:', error);
                reject({
                    status: false,
                    msg: "Something Went Wrong"
                })
            }else{
                resolve({
                    status: true,
                    msg: "Success",
                    result:result
                })
            }
        })
    })
}


async function updateDept(req) {
  return new Promise((resolve, reject) => {
    const macIds = req.body.macId; // array of MAC IDs
    const depID = req.body.depid;
    // Create placeholders for parameterized query
    const placeholders = macIds.map(() => '?').join(',');    
    const updateQuery = ` UPDATE ip_info  SET dept_id = ? WHERE MAC_Address  IN (${placeholders}) `;

    db.connection.query(updateQuery, [depID, ...macIds], (error, result) => {
      if (error) {
        console.error("Update failed:", error);
        return reject({
          status: false,
          msg: "Update operation failed"
        });
      }
      resolve({
        status: true,
        msg: `${result.affectedRows} records updated successfully`
      });
    });
  });
}


module.exports = { addDeptName,getDept ,updateDept }