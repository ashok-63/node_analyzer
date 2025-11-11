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

    const keyConfigs = {
        'lockunlock': {
            table: 'session_lockunlock',
            columns: ['accountdomain', 'account', 'activitytype', 'lock', 'unlock', 'timestamp']
        },
        'shutdownsession': {
            table: 'shutdownsession',
            columns: ['account', 'activitytype', 'timestamp']

        }
    };
    const key = req.file.originalname.split('.')[0];
    const config = keyConfigs[key];

    if (!config || config.columns.length == 0) {
        return res.status(400).send('Unsupported or unimplemented log Key.');
    }

    try {
        const result = await client.insert({
            table: config.table,
            values: fileStream,
            format: 'CSV',
            columns: config.columns,
            max_insert_errors: 10,
            clickhouse_settings: {
                input_format_allow_errors_num: 0,
                format_csv_allow_double_quotes: false,
                format_csv_delimiter: '#',
                async_insert: 1,
                wait_for_async_insert: 1,
                async_insert_busy_timeout_ms: 10000,
                async_insert_max_data_size: '1000000',
                max_memory_usage: 8000000000,
                max_memory_usage_for_user: 8000000000,

            },
        });
        res.send(`File uploaded and data inserted into ${config.table} successfully.`);
    } catch (error) {
        console.error(`Error inserting data into ${config.table}:`, error);
        res.status(500).send(`Error inserting data into ${config.table}.`);
    } finally {
        fs.unlinkSync(filePath); // Remove the file after processing
        fs.rmdir()
    }
});

module.exports = router;