
const { createClient } = require('@clickhouse/client');
var mysql = require('mysql2');

/* Live from locak enviroment */
const client = createClient({ url: 'http://apcbd.mallab.net:8123', database:"syslogfortigate", password: 'hdkzs@836*'});

/* Live from live server */
// const client = createClient({ url: 'http://192.168.1.7:8123', database:"syslogfortigate", password: 'hdkzs@836*'});

async function connect() { try { await client.ping(); console.log('Connected to ClickHouse'); } catch (error) { console.error('Connection failed:', error); } }

//  var db = {
//    connection: mysql.createPool({
//          host: 'localhost',
//          user: 'root',
//          password: 'Bidk@%1ck',
//          database: 'syslogfortigate',
//          port: 3308
//      }),
//  }



var db = {
    connection: mysql.createPool({
        host: 'srv12.computerkolkata.com',
        user: 'syslogfortigate',
        password: 'L5&myN9EB7ZFWTQ',
        database: 'syslogfortigate',
        port: 3308
    })
}



module.exports = { connect, client , db };