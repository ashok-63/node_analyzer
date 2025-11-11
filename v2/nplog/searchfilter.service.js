var express = require('express');
var router = express.Router();
const fs = require('fs');
const { client } = require('../../helper/helperService');

const multer = require('multer');

const path = require('path');

var uploadcsv_anydesklogs = multer.diskStorage({

    destination: function (req, file, cb) {
        var foldername = file.originalname.split('.')[0];
        fs.mkdirSync(path.resolve('uploads/nplogs/' + foldername + "_inbox"), {
            recursive: true
        });
        cb(null, path.resolve('uploads/nplogs/' + foldername + "_inbox"));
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

    const filePath = req.file.path;
    const fileStream = fs.createReadStream(filePath);


    var columns = ['title', 'porcess_name', 'first_seen', 'last_seen', 'app_hit_count', 'foreground_time']

    try {
        const result = await client.insert({
            table: 'tbl_searchfilterlog',
            values: fileStream,
            format: 'CSV',
            columns: columns,
            max_insert_errors: 10,
            clickhouse_settings: {
                input_format_with_names_use_header: 1,
                input_format_allow_errors_num: 0,
                format_csv_allow_double_quotes: false,
                format_csv_delimiter: '$',
                async_insert: 1,
                wait_for_async_insert: 1,
                async_insert_busy_timeout_ms: 10000,
                async_insert_max_data_size: '1000000',
                max_memory_usage: 8000000000,
                max_memory_usage_for_user: 8000000000
            }
        });

        res.send(`File uploaded and data inserted into tbl_searchfilterlog successfully.`);
    } catch (error) {
        console.error(`Error inserting data into tbl_searchfilterlog:`, error);
        res.status(500).send(`Error inserting data into tbl_searchfilterlog.`);
    } finally {
        fs.unlinkSync(filePath); // Remove the file after processing
        fs.rmdir()
    }
});

module.exports = router;