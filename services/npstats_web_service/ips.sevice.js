const { db } = require("../../helper/helperService");
const fs = require('fs');
const csv = require('csv-parser');
const iconv = require("iconv-lite");

function IpTracker(req, res) {
  return new Promise((resolve, reject) => {
    try {
      console.log("IPTracker Started..!")
      fs.createReadStream(req.file.path).pipe(iconv.decodeStream("utf-16")).pipe(csv()).on("data", (row) => {
        const query = ` INSERT INTO ip_info ( IP, Name, MAC_Address, Manufacture, Port_445, Port_3389, Port, OS_Name, Status, EPS_Agent, NP_Details, Comments, Install_Time, Other_IPs,CorpID ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
        const values = [
          row["IP"],
          row["Name"],
          row["MAC Address"],
          row["Manufature"],
          row["Other IP's"],
          row["445 Port"],
          row["3389 Port"],
          row["Port"],
          row["OS Name"] || null,
          row["Status"] || null,
          row["EPS Agent"] || null,
          row["NP Details"] || null,
          row["Comments"] || null,
          row["Install Time"],
          row["CorpId"],
        ];
        db.connection.query(query, values, (err) => {
          if (err) {
            if (err.code == 'ER_DUP_ENTRY') {
              resolve({
                staus: true,
                msg: "Unique data Inserted Successfully"
              })
            } else {
              reject({
                staus: false,
                msg: "Error Inserting Data"
              })
            }
          } else {
            resolve({
              status: true,
              msg: "Data Inserted Succssfully"
            })
          }
        });
      })
        .on("end", () => {
          console.log("CSV successfully imported using UTF-8 encoding!");
        });
    } catch (err) {
      console.log("##error: ", err);
      reject(err)
    }
  })
}


function getip() {
  return new Promise((resolve, reject) => {
    const sql = `SELECT  CONCAT(IP,',',Name,',',MAC_Address) as result FROM ip_info GROUP BY IP`;
    db.connection.query(sql, async (error, result) => {
      if (error) {
        reject("Something Went Wrong");
      } else {
        if (result.length == 0) {
          resolve({
            Status: true,
            msg: "No data Found"
          })
        } else {
          var text = ""
          const rows = await result.map(entry => { text += entry.result + '\n' });
          resolve(text);
        }
      }
    });
  });
}


function getipv2() {
  return new Promise((resolve, reject) => {
    const sql = `SELECT IP FROM ip_info group by IP`;
    db.connection.query(sql, async (error, result) => {
      if (error) {
        reject("Something Went Wrong");
      } else {
        if (result.length == 0) {
          resolve({
            Status: true,
            msg: "No data Found"
          })
        } else {
          resolve({
            status: true,
            msg: "Success",
            result: result
          });
        }
      }
    });
  });
}


function getipv2web(offset, limit, sortby, order = 'desc') {
  return new Promise((resolve, reject) => {
    if (sortby =='dept_name') {
      sortby = 'dgn.dpt_name' 
    }
    var sql = `SELECT ipf.*, dgn.dpt_name  FROM ip_info as ipf LEFT JOIN  dept_group_name  as dgn ON ipf.dept_id = dgn.dept_id order by ${sortby} ${order} LIMIT ${limit} OFFSET ${offset}`;
    db.connection.query(sql, async (error, result) => {
      if (error) {
        reject("Something Went Wrong");
      } else {
        if (result.length == 0) {
          resolve({
            Status: true,
            msg: "No data Found"
          })
        } else {
          getIpTotal().then((getIpTotal) => {
            resolve({
              status: true,
              msg: "Success",
              data: result,
              tatal: getIpTotal.result[0].C
            });
          }).catch((err) => {
            reject({
              status: false,
              msg: err
            })
          });
        }
      }
    });
  });
}


function getIpTotal() {
  return new Promise((resolve, reject) => {
    const sql = `SELECT count(Id) as C FROM ip_info`;
    db.connection.query(sql, async (error, result) => {
      if (error) {
        console.log(error);
        reject({
          status: false,
          msg: error
        })
      } else {
        resolve({
          status: true,
          msg: "Success",
          result: result
        })
      }
    });
  });
}




module.exports = { IpTracker, getip, getipv2, getipv2web }