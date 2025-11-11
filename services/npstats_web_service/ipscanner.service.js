
const csv = require("csv-parser");
const path = require('path');
const fs = require('fs');
const iconv = require("iconv-lite");
const { db } = require("../../helper/helperService");

async function addIpScanner(req, res) {
  try {
    // console.log("Files Object check here: #1", req.file)
    console.log("Files Object check here: #2", req.files);
    const filePath = path.resolve(`csv/${req.files[0]?.filename}`);

    if (!fs.existsSync(filename)) {
      throw ('file path not found!')
    }

    fs.createReadStream(filePath)
      .pipe(iconv.decodeStream("utf-16")) // ensure UTF-8 decoding
      .pipe(csv())
      .on("data", (row) => {

        console.log("row ##", row)
        const query = `
      INSERT INTO ip_info (
        IP, Name, MAC_Address, Manufacture, Port_445, Port_3389,
        Port, OS_Name, Status, EPS_Agent, NP_Details, Comments,
        Install_Time, Other_IPs, CorpID
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

        const values = [
          row["IP"],
          row["Name"],
          row["MAC Address"],
          row["Manufature"],
          row["Other IP's"],
          row["445 Port"] == "ON",
          row["3389 Port"] == "ON",
          row["Port "] == "ON",
          row["OS Name"] || null,
          row["Status"] || null,
          row["EPS Agent"] || null,
          row["NP Details"] || null,
          row["Comments"] || null,
          row["Install Time"],
          row["CorpID"] || null,
        ];

        db.connection.query(query, values, (err, result) => {
          if (err) {
            console.error("Insert Error:", err);
          }
          if (result['affectedRows'] == 1) {
            console.log("isereted data#####", result)
            res.jsonp({ status: true, message: 'Success' })
          }
        });
      }).on("end", () => { console.log("CSV successfully imported using UTF-8 encoding!"); });

  } catch (err) {
    console.log("##error: ", err);
    res.jsonp({ status: false, error: err })
  }
}

module.exports = { addIpScanner }
