var express = require('express');
var router = express.Router();
const fs = require('fs');
const { client } = require('../../helper/helperService');

const multer = require('multer');

const path = require('path');

var uploadcsv_anydesklogs = multer.diskStorage({
    destination: function (req, file, cb) {
        var foldername = file.originalname.split('.')[0];
        fs.mkdirSync(path.resolve('uploads/syslog/' + foldername + "_inbox"), {
            recursive: true
        });
        cb(null, path.resolve('uploads/syslog/' + foldername + "_inbox"));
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
        'app-ctrl': {
            table: 'appctrl',
            columns: ['datetime', 'devname', 'devid', 'eventtime', 'tz', 'logid', 'type', 'subtype', 'eventtype', 'level', 'vd', 'appid', 'srcip', 'srccountry', 'dstip', 'dstcountry', 'srcport', 'dstport', 'srcintf', 'srcintfrole', 'dstintf', 'dstintfrole', 'proto', 'service', 'direction', 'policyid', 'poluuid', 'policytype', 'sessionid', 'applist', 'action', 'appcat', 'app', 'hostname', 'incidentserialno', 'url', 'msg', 'apprisk', 'scertcname', 'scertissuer', `computername`, `macid`, `corp_id`]
        },
        'dns': {
            table: 'dnsv2',
            columns: ['datetime', 'devname', 'devid', 'eventtime', 'tz', 'logid', 'type', ' subtype', 'eventtype', 'level', 'vd', 'policyid', 'poluuid', 'policytype', 'sessionid', 'srcip', 'srcport', 'srccountry', 'srcintf', 'srcintfrole', 'srcuuid', 'dstip', 'dstport', 'dstcountry', 'dstintf', 'dstintfrole', 'dstuuid', 'proto', 'profile', 'srcmac', 'xid', 'qname', 'qtype', 'qtypeval', 'qclass', `computername`, `macid`, `corp_id`]

        },
        'forward': {
            table: 'forward',
            columns: ['datetime', 'devname', 'devid', 'eventtime', 'tz', 'logid', 'type', 'subtype', 'level', 'vd', 'srcip', 'srcname', 'srcport', 'srcintf', 'srcintfrole', 'dstip', 'dstport', 'dstintf', 'dstintfrole', 'srcuuid', 'dstuuid', 'srccountry', 'dstcountry', 'sessionid', 'proto', 'action', 'policyid', 'policytype', 'poluuid', 'policyname', 'service', 'trandisp', 'transip', 'transport', 'appid', 'app', 'appcat', 'apprisk', 'applist', 'duration', 'sentbyte', 'rcvdbyte', 'sentpkt', 'rcvdpkt', 'vwlid', 'wanin', 'wanout', 'lanin', 'lanout', 'utmaction', 'countweb', 'countapp', 'srchwvendor', 'osname', 'srcswversion', 'mastersrcmac', 'srcmac', 'srcserver', 'computername', 'macid', 'corp_id']
        },
        'ips': {
            table: 'ips',
            columns: ['datetime', 'devname', 'devid', 'eventtime', 'tz', 'logid', 'type', 'subtype', 'eventtype', 'level', 'vd', 'severity', 'srcip', 'srccountry', 'dstip', 'dstcountry', 'srcintf', 'srcintfrole', 'dstintf', 'dstintfrole', 'sessionid', 'action', 'proto', 'service', 'policyid', 'poluuid', 'policytype', 'attack', 'srcport', 'dstport', 'direction', 'attackid', 'profile', 'ref', 'incidentserialno', 'msg', 'crscore', 'craction', 'crlevel', 'computername', 'macid', 'corp_id']
        },
        'local': {
            table: 'local',
            columns: ['datetime', 'devname', 'devid', 'eventtime', 'tz', 'logid', 'type', 'subtype', 'level', 'vd', 'srcip', 'identifier', 'srcintf', 'srcintfrole', 'dstip', 'dstintf', 'dstintfrole', 'sessionid', 'proto', 'action', 'policyid', 'policytype', 'service', 'trandisp', 'app', 'duration', 'sentbyte', 'rcvdbyte', 'sentpkt', 'rcvdpkt', 'appcat', 'srchwvendor', 'mastersrcmac', 'srcmac', 'srcserver', 'computername', 'macid', 'corp_id']
        },
        'ssl': {
            table: 'ssl',
            columns: ['datetime', 'devname', 'devid', 'eventtime', 'tz', 'logid', 'type', 'subtype', 'eventtype', 'level', 'vd', 'action', 'policyid', 'poluuid', 'policytype', 'sessionid', 'service', 'profile', 'srcip', 'srcport', 'srccountry', 'dstip', 'dstport', 'dstcountry', 'srcintf', 'srcintfrole', 'dstintf', 'dstintfrole', 'srcuuid', 'dstuuid', 'proto', 'eventsubtype', 'msg', 'hostname', 'computername', 'macid', 'corp_id']
        },
        'system': {
            table: 'system',
            columns: ['datetime', 'devname', 'devid', 'eventtime', 'tz', 'logid', 'type', 'subtype', 'level', 'vd', 'logdesc', 'action', 'cpu', 'mem', 'totalsession', 'disk', 'bandwidth', 'setuprate', 'disklograte', 'fazlograte', 'freediskstorage', 'sysuptime', 'waninfo', 'msg', 'corp_id']
        },
        'waf': {
            table: 'waf',
            columns: ['datetime', 'devname', 'devid', 'eventtime', 'tz', 'logid', 'type', 'subtype', 'eventtype', 'level', 'vd', 'policyid', 'poluuid', 'policytype', 'sessionid', 'profile', 'srcip', 'srcport', 'srccountry', 'srcuuid', 'dstip', 'dstport', 'dstcountry', 'dstuuid', 'srcintf', 'srcintfrole', 'dstintf', 'dstintfrole', 'proto', 'httpmethod', 'service', 'url', 'agent', 'severity', 'action', 'direction', 'agent1', 'eventid', 'msg', 'computername', 'macid', 'corp_id']
            //           datetime   , devname  , devid  , eventtime  , tz  , logid  , type  , subtype  , eventtype  , level  , vd  ,  policyid , poluuid   , policytype , sessionid  ,  profile   ,srcip,  srcport  ,  srccountry,   srcuuid  ,dstip  , dstport  ,  dstcountry ,  dstuuid  , srcintf ,  srcintfrole ,  dstintf ,  dstintfrole ,  proto ,  httpmethod ,  service ,  url , agent  ,  severity  , action ,  direction ,  agent  ,  eventid ,  msg  ,  computername  , macid  , corp_id
        },
        'webfilter': {
            table: 'webv2',
            columns: ["datetime", 'devname', 'devid', 'eventtime', 'tz', 'logid', 'type', 'subtype', 'eventtype', 'level', 'vd', 'policyid', 'poluuid', 'policytype', 'sessionid', 'srcip', 'srcport', 'srccountry', 'srcintf', 'srcintfrole', 'srcuuid', 'dstip', 'dstport', 'dstcountry', 'dstintf', 'dstintfrole', 'dstuuid', 'proto', 'service', 'hostname', 'profile', 'action', 'reqtype', 'url', 'sentbyte', 'rcvdbyte', 'direction', 'msg', 'ratemethod', 'cat', 'computername', 'macid', 'corp_id', 'category_name']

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
                // async_insert_max_data_size: '1000000',
                // max_memory_usage: 8000000000,
                // max_memory_usage_for_user: 8000000000,

            },
        });
        res.send(`File uploaded and data inserted into ${config.table} successfully.`);
    } catch (error) {
        console.error(`Error inserting data into ${config.table}:`, error);
        res.status(500).send(`Error inserting data into ${config.table}.`);
    } finally {
        fs.unlinkSync(filePath); // Delete uploaded file

        const folderPath = path.dirname(filePath); // Gets the uploaded folder
        fs.rmSync(folderPath, { recursive: true, force: true }); // Deletes the folder
    }
});

module.exports = router;

/* -------------------------------------------------------END PHASE III ------------------------------------------------------------- */



/* -------------------------------------------------------PHASE III ------------------------------------------------------------- */
/**
 * @api {post} syslog Upload AnyDesk Logs CSV
 * @apiName UploadAnyDeskLogs
 * @apiGroup SYSlog
 *
 * @apiParam {File} file CSV file to upload containing the following fields based on the log type specified by the Key query parameter:
 * 
 * @apiParam (Log Types) {String} app-ctrl Fields:
 * - datetime: Date and time of the log entry.
 * - devname: Name of the device generating the log.
 * - devid: ID of the device generating the log.
 * - eventtime: Time of the event.
 * - tz: Time zone of the event.
 * - logid: Unique identifier for the log entry.
 * - type: Type of the log entry.
 * - subtype: Subtype of the log entry.
 * - eventtype: Type of event (e.g., traffic, security).
 * - level: Severity level of the log entry.
 * - vd: Virtual domain associated with the log.
 * - appid: Application ID.
 * - srcip: Source IP address.
 * - srccountry: Country of the source IP.
 * - dstip: Destination IP address.
 * - dstcountry: Country of the destination IP.
 * - srcport: Source port.
 * - dstport: Destination port.
 * - srcintf: Source interface.
 * - srcintfrole: Role of the source interface.
 * - dstintf: Destination interface.
 * - dstintfrole: Role of the destination interface.
 * - proto: Protocol used (e.g., TCP, UDP).
 * - service: Service used (e.g., HTTP, FTP).
 * - direction: Direction of the traffic (e.g., inbound, outbound).
 * - policyid: ID of the policy applied.
 * - poluuid: UUID of the policy.
 * - policytype: Type of the policy.
 * - sessionid: ID of the session.
 * - applist: List of applications.
 * - action: Action taken (e.g., allowed, blocked).
 * - appcat: Category of the application.
 * - app: Name of the application.
 * - hostname: Hostname of the source.
 * - incidentserialno: Serial number of the incident.
 * - url: URL accessed.
 * - msg: Message associated with the log entry.
 * - apprisk: Risk level of the application.
 * - scertcname: Name of the certificate.
 * - scertissuer: Issuer of the certificate.
 *
 * @apiParam (Log Types) {String} dns Fields:
 * - datetime, devname, devid, eventtime, tz, logid, type, subtype, eventtype, level, vd, policyid, poluuid, policytype, sessionid, srcip, srcport, srccountry, srcintf, srcintfrole, dstip, dstport, dstcountry, dstintf, dstintfrole, proto, profile, srcmac, xid, qname, qtype, qtypeval, qclass
 *
 * @apiParam (Log Types) {String} forward Fields:
 * - datetime, devname, devid, eventtime, tz, logid, type, subtype, level, vd, srcip, srcname, srcport, srcintf, srcintfrole, dstip, dstport, dstintf, dstintfrole, srcuuid, dstuuid, srccountry, dstcountry, sessionid, proto, action, policyid, policytype, poluuid, policyname, service, trandisp, transip, transport, appid, app, appcat, apprisk, applist, duration, sentbyte, rcvdbyte, sentpkt, rcvdpkt, vwlid, wanin, wanout, lanin, lanout, utmaction, countweb, countapp, srchwvendor, osname, srcswversion, mastersrcmac, srcmac, srcserver
 *
 * @apiParam (Log Types) {String} ips Fields:
 * - datetime, devname, devid, eventtime, tz, logid, type, subtype, eventtype, level, vd, severity, srcip, srccountry, dstip, dstcountry, srcintf, srcintfrole, dstintf, dstintfrole, sessionid, action, proto, service, policyid, poluuid, policytype, attack, srcport, dstport, direction, attackid, profile, ref, incidentserialno, msg, crscore, craction, crlevel
 *
 * @apiParam (Log Types) {String} local Fields:
 * - datetime, devname, devid, eventtime, tz, logid, type, subtype, level, vd, srcip, identifier, srcintf, srcintfrole, dstip, dstintf, dstintfrole, sessionid, proto, action, policyid, policytype, service, trandisp, app, duration, sentbyte, rcvdbyte, sentpkt, rcvdpkt, appcat, srchwvendor, mastersrcmac, srcmac, srcserver
 *
 * @apiParam (Log Types) {String} ssl Fields:
 * - datetime, devname, devid, eventtime, tz, logid, type, subtype, eventtype, level, vd, action, policyid, poluuid, policytype, sessionid, service, profile, srcip, srcport, srccountry, dstip, dstport, dstcountry, srcintf, srcintfrole, dstintf, dstintfrole, srcuuid, dstuuid, proto, eventsubtype, msg, hostname
 *
 * @apiParam (Log Types) {String} system Fields:
 * - datetime, devname, devid, eventtime, tz, logid, type, subtype, level, vd, logdesc, action, cpu, mem, totalsession, disk, bandwidth, setuprate, disklograte, fazlograte, freediskstorage, sysuptime, waninfo, msg
 *
 * @apiParam (Log Types) {String} waf Fields:
 * - datetime, devname, devid, eventtime, tz, logid, type, subtype, eventtype, level, vd, policyid, poluuid, policytype, sessionid, profile, srcip, srcport, srccountry, srcuuid, dstip, dstport, dstcountry, dstuuid, srcintf, srcintfrole, dstintf, dstintfrole, proto, httpmethod, service, url, agent, severity, action, direction, agent1, eventid, msg
 *
 * @apiParam (Log Types) {String} webfilter Fields:
 * - datetime, devname, devid, eventtime, tz, logid, type, subtype, eventtype, level, vd, policyid, poluuid, policytype, sessionid, srcip, srcport, srccountry, srcintf, srcintfrole, srcuuid, dstip, dstport, dstcountry, dstintf, dstintfrole, dstuuid, proto, service, hostname, profile, action, reqtype, url, sentbyte, rcvdbyte, direction, msg, ratemethod, cat
 *
 * @apiSuccess {String} message Success message indicating the table into which data was inserted.
 *
 * @apiError {String} message Error message.
 * @apiError (400) {String} message Unsupported or unimplemented log Key.
 * @apiError (500) {String} message Error inserting data into the specified table.
 */

