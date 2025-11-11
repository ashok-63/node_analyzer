
const { client } = require("../../helper/helperService");

function customeQuery(body, CorpID) {
    return new Promise(async (resolve, reject) => {
        try {
            let sql = body.toString();
            const result = await client.query({ query: sql, format: 'JSONEachRow' });
            const data = await result.json();   
            resolve({
                status: true,
                msg: "success",
                result: data,
            });
        } catch (error) {
            resolve({
                status: false,
                msg: "error",
                result: error
            });
        }
    });
}

module.exports = { customeQuery }