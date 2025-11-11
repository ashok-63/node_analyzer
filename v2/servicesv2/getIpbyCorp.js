const { db } = require("../../helper/helperService");
const fs = require('fs');
const csv = require('csv-parser');
const iconv = require("iconv-lite");


function getipbyCorp(CorpID) {
  return new Promise((resolve, reject) => {
    // const sql = `SELECT  CONCAT(IP,',',Name,',',MAC_Address) as result FROM ip_info  where CorpID = '${CorpID}' GROUP BY IP`;
    const sql = `SELECT CONCAT(IP,',',MIN(Name),',',MIN(MAC_Address)) AS result FROM ip_info WHERE  CorpID = '${CorpID}' GROUP BY IP;`;
    db.connection.query(sql, async (error, result) => {
      if (error) {
        reject("Something Went Wrong");
      } else {
        if (result.length == 0) {
          resolve({
            Status: true,
            msg: `No data Found For ${CorpID}`
          })
        } else {
          var text = ""
          const rows = await result.map(entry => { text += entry.result + '\n' });
             text += "#npav#";
          resolve(text);
        }
      }
    });
  });
}

function fgcat() {
  return new Promise((resolve, reject) => {
    const sql = `SELECT CONCAT(cat_id,',',cat_name) as result FROM fortig_categories`;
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



module.exports = { getipbyCorp, fgcat }