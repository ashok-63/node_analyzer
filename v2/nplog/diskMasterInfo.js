const express = require('express');
const router = express.Router();
const fs = require('fs');
const { db } = require('../../helper/helperService');
const multer = require('multer');
const path = require('path');
const csv = require('fast-csv'); // For parsing CSV


var uploadcsv_anydesklogs = multer.diskStorage({
    destination: function (req, file, cb) {
        var foldername = file.originalname.split('.')[0];
        const folderPath = path.resolve('uploads/nplogs/' + foldername + "_inbox");
        fs.mkdirSync(folderPath, { recursive: true });
        cb(null, folderPath);
    },
    filename: function (req, file, cb) {
        let fn = file.originalname.split(path.extname(file.originalname))[0] + '-' + Date.now() + path.extname(file.originalname);
        cb(null, fn);
    }
});

var uploadcsv_api_anydesklogs = multer({
    storage: uploadcsv_anydesklogs,
    limits: { fileSize: 700 * 1024 * 1024 } // 700 MB limit
});


router.post('/', uploadcsv_api_anydesklogs.single('file'), async function (req, res, next) {
    if (!req.file) {
        return res.status(400).send('No file uploaded.');
    }
    const filePath = req.file.path;

    const results = [];
    fs.createReadStream(filePath)
        .pipe(csv.parse({ headers: true, delimiter: '&' })) // Using & as delimiter
        .on('data', (row) => results.push(row))
        .on('end', async () => {
            try {
                for (const row of results) {
                    const LicKey = row['LicKey'];
                    const CorpId = row['CorpId'];
                    const DriveLetter = row['DriveLetter'];

                    var values = [
                        row['CorpId'], row['LicKey'], row['DriveLetter'], row['FreeSpace'], row['TotalSpace'], row['UsedSpace'], row['LabelName']
                    ];

                    const [existingRecord] = await db.connection.promise().query(`SELECT * FROM disk_master_info WHERE LicKey = '${LicKey}' AND corp_id = '${CorpId}' AND driveLetter = '${DriveLetter}' `);

    

                    if (existingRecord.length > 0) {
                        console.log(`SELECT * FROM disk_master_info WHERE LicKey = '${LicKey}'`);

                        await db.connection.promise().query(`
                            UPDATE disk_master_info SET
                            corp_id = ? ,
                            licKey = ? , 
                            driveLetter = ?,
                            freeSpace =? ,
                            totalSpace =  ? ,
                            usedSpace = ? ,
                            labelName= ? 
                            WHERE LicKey = '${LicKey}'
                        `, [...values]);
                    } else {
                        await db.connection.promise().query(`
                            INSERT INTO disk_master_info ( corp_id, licKey, driveLetter, freeSpace, totalSpace, usedSpace, labelName ) VALUES ?`, [[values]]);
                    }
                }

                res.send('File uploaded and data processed successfully.');

            } catch (error) {
                console.error('Error processing data:', error);
                res.status(500).send('Error processing data.');
            } finally {
                fs.unlinkSync(filePath);
                const foldername = req.file.originalname;
                const folderPath = path.resolve('uploads/nplogs/' + foldername + "_inbox");
                try {
                    await fs.promises.rm(folderPath, { recursive: true, force: true });
                    console.log("Directory removed successfully");
                } catch (err) {
                    console.error("Error removing directory:", err);
                }
            }
        });
});



module.exports = router;
