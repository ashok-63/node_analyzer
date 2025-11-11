const express = require('express');
const router = express.Router();
const fs = require('fs');
const { client, db } = require('../../helper/helperService');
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
                    const licNo = row['LicNo'];

                    // Check if the record with licNo already exists
                    const [existingRecord] = await db.connection.promise().query(` SELECT * FROM syslogfortigate_hwinfo WHERE licNo = '${licNo}'`);
                    
                    const values = [
                        row['LicNo'], row['PhysicalMemory'], row['ProcessorName'], row['ProcessorSpeed'], row['HDDCount'], row['Manufacturer'],
                        row['Model'], row['OSName'], row['OSVersion'], row['HDD1Name'], row['HDD1Size'], row['HDD2Name'], row['HDD2Size'],
                        row['HDD3Name'], row['HDD3Size'], row['HDD4Name'], row['HDD4Size'], row['HDD5Name'], row['HDD5Size'],
                        row['LC1'], row['LC2'], row['LC3'], row['LC4'], row['LC5'], row['DiskSpace'], row['IPData'],
                        row['UserInfo'], row['Startup'], row['OSKey'], row['RptTime'], row['MAC1'], row['MAC2'], row['MAC3'],
                        row['MAC4'], row['LapSerialNumber'], row['Monitor1Name'], row['Monitor1Manufacturer'], row['Monitor2Name'],
                        row['Monitor3Name'], row['Monitor2Manufacturer'], row['Monitor3Manufacturer'], row['Monitors1SerialNumber'],
                        row['Monitors2SerialNumber'], row['Monitors3SerialNumber'], row['HRse'], row['VRse']
                    ];

                    if (existingRecord.length > 0) {
                        console.log(`SELECT * FROM syslogfortigate_hwinfo WHERE licNo = '${licNo}'`);

                        await db.connection.promise().query(`
                            UPDATE syslogfortigate_hwinfo SET
                            physicalMemory = ?, processorName = ?, processorSpeed = ?, hddCount = ?, manufacturer = ?, model = ?, osName = ?, 
                            osVersion = ?, hdd1Name = ?, hdd1Size = ?, hdd2Name = ?, hdd2Size = ?, hdd3Name = ?, hdd3Size = ?, hdd4Name = ?, 
                            hdd4Size = ?, hdd5Name = ?, hdd5Size = ?, lc1 = ?, lc2 = ?, lc3 = ?, lc4 = ?, lc5 = ?, diskSpace = ?, ipData = ?, 
                            userInfo = ?, startup = ?, osKey = ?, rptTime = ?, mac1 = ?, mac2 = ?, mac3 = ?, mac4 = ?, lapSerialNumber = ?, 
                            monitor1Name = ?, monitor1Manufacturer = ?, monitor2Name = ?, monitor3Name = ?, monitor2Manufacturer = ?, 
                            monitor3Manufacturer = ?, monitors1SerialNumber = ?, monitors2SerialNumber = ?, monitors3SerialNumber = ?, 
                            hrse = ?, vrse = ? WHERE licNo = '${licNo}'
                        `, [...values]);
                    } else {
                        // Record does not exist, insert it
                        await db.connection.promise().query(`
                            INSERT INTO syslogfortigate_hwinfo (
                                licNo, physicalMemory, processorName, processorSpeed, hddCount,
                                manufacturer, model, osName, osVersion, hdd1Name, hdd1Size, hdd2Name, hdd2Size,
                                hdd3Name, hdd3Size, hdd4Name, hdd4Size, hdd5Name, hdd5Size,
                                lc1, lc2, lc3, lc4, lc5, diskSpace, ipData, userInfo, startup,
                                osKey, rptTime, mac1, mac2, mac3, mac4, lapSerialNumber, monitor1Name,
                                monitor1Manufacturer, monitor2Name, monitor3Name, monitor2Manufacturer,
                                monitor3Manufacturer, monitors1SerialNumber, monitors2SerialNumber,
                                monitors3SerialNumber, hrse, vrse
                            ) VALUES ?
                        `, [[values]]);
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
