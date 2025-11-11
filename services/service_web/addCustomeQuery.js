
const { client } = require("../../helper/helperService");

function addCustomeQuery(body) {
    return new Promise(async (resolve, reject) => {
        try {
             const timestamp = Date.now();
            const result = await client.insert({
                table: 'queries',
                values: [
                    {
                        id:timestamp,
                        query: body.customQuery,
                        name: body.queryname
                    },
                ],
                format: 'JSONEachRow',
            });
            resolve({ status: true, msg: "Success", result: result, });
        } catch (error) {
            console.error('Query failed:', error);
            resolve({ status: false, msg: "error", result: error });
        }
    });
}

module.exports = { addCustomeQuery }