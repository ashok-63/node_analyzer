
const { client } = require("../../helper/helperService");

async function getQueries() {
    try {
        const customeQuery = `SELECT * FROM queries LIMIT 100`;
        const customeQueryResult = await client.query({ query: customeQuery, format: 'JSONEachRow' });
        const customeQueries = await customeQueryResult.json();
        return { status: true, msg: "Success", queries: customeQueries};
    } catch (error) {
        return { status: false, msg: "error", result: error };
    }
}




module.exports = { getQueries }