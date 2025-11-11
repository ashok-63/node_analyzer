const { client } = require("../../helper/helperService");
const fs = require('fs').promises;
const path = require('path');

async function igonrelist(data, CorpID) {
    console.log("data");
    console.log(data);


    const keyConfigs = {
        'webfilter': 'white_list_domain',
        'dns': 'dns_white_list_domain',
    };
    const config = keyConfigs[data];

    var sql = `select domain from ${config} where corp_id= '${CorpID}' AND ignore_client= 'true' `;

    try {
        const result = await client.query({ query: sql, format: 'JSONEachRow' });
        const rows = await result.json();
        const domainsArray = rows.map(item => item.domain);
        const commaSeparatedDomains = domainsArray.join(',') + ', #npav#';  // Append the string
        return commaSeparatedDomains;  // Return just the string
    } catch (error) {
        console.error('Query failed:', error);
        return "error";  // or handle error string as needed
    }
}

async function ignorelistupdate(data,CorpID) {

    const keyConfigs = {
        'webfilter': 'whitelist_domians_update_webfilter',
        'dns': 'whitelist_domians_update_DNS',
    };
    const config = keyConfigs[data];
    const dirPath = path.join('./', 'v2', `${config}` , `${CorpID}`);
    try {
        const files = await fs.readdir(dirPath);
        const txtFiles = files.filter(file => file.endsWith('.txt'));
        if (txtFiles.length == 0) {
            return `No Update Against ${CorpID}.`;
        }
        const filePath = path.join(dirPath, txtFiles[0]); // Pick the first .txt file
        const fileContent = await fs.readFile(filePath, 'utf-8');
        return fileContent;
    } catch (err) {
        console.error('Error reading file:', err.message);
        if (err.message = ' no such file or directory') {
            return `No Update Against ${CorpID}`;
        }
        return "Error in File try again"
    }
}

module.exports = { igonrelist, ignorelistupdate }
