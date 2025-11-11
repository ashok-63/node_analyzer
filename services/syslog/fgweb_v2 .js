var express = require('express');
var router = express.Router();
const fs = require('fs');
const { client } = require('../../helper/helperService');
const { Stream } = require('stream');
const multer = require('multer');
const path = require('path');


var uploadcsv_anydesklogs = multer.diskStorage({

    destination: function (req, file, cb) {
        let datenow = Date.now();
        var foldername = req.query.Key ;
        fs.mkdirSync(path.resolve('uploads/fgweb_v2/'+foldername+"_inbox"), {
            recursive: true
        });
        cb(null, path.resolve('uploads/fgweb_v2/'+foldername+"_inbox" ));
    },
    filename: function (req, file, cb) {
        let fn = file.originalname.split(path.extname(file.originalname))[0] + '-' + Date.now() + path.extname(file.originalname);
        cb(null, fn);
    }
});

var uploadcsv_api_anydesklogs = multer({
    storage: uploadcsv_anydesklogs,
    limits: {
        fileSize: 700 * 1024 * 1024
    }
});


router.post('/', uploadcsv_api_anydesklogs.single('file'), async function (req, res, next) {
    if (!req.file) {
        return res.status(400).send('No file uploaded.');
    }
    let columns = [`datetime`,`devname`,`devid`,`eventtime`,`tz`,`logid`,`type`,`subtype`,`eventtype`,`level`,`vd`,`policyid`,`poluuid`,`policytype`,`sessionid`,`srcip`,`srcport`,`srccountry`,`srcintf`,`srcintfrole`,`srcuuid`,`dstip`,`dstport`,`dstcountry`,`dstintf`,`dstintfrole`,`dstuuid`,`proto`,`service`,`hostname`,`profile`,`action`,`reqtype`,`url`,`sentbyte`,`rcvdbyte`,`direction`,`msg`,`ratemethod`,`cat`,`computername` ,`macid`,`corp_id`]
    const filePath = req.file.path
    const fileStream = fs.createReadStream(filePath)
    try {
        var reslut = await client.insert({
            table: "webv2",
            values: fileStream,
            format: 'CSV',
            columns: columns,
            max_insert_errors: 10,
            clickhouse_settings: {
                input_format_allow_errors_num: 200,
                format_csv_allow_double_quotes: false, // Disable double quotes
                format_csv_delimiter: "#", // Specify the CSV delimiter
                async_insert: 1,
                wait_for_async_insert: 1,
                async_insert_busy_timeout_ms: 5000,
                async_insert_max_data_size: '1000000',
                async_insert_busy_timeout_ms: 10000,
            },
        })

        res.send('#Success#File uploaded and data inserted successfully.');
    } catch (error) {
        console.error('#Error#inserting data:', error);
        res.status(500).send('Error inserting data into ClickHouse.');
    } finally {
        setTimeout(() => {
            fs.rm(path.dirname(filePath), { recursive: true, force: true }, (err) => {
                if (err) {
                    console.error('Error removing directory:', err);
                }
            });
        }, 2000);
    }
});



/* -------------------------------------------------------END PHASE III ------------------------------------------------------------- */

module.exports = router;