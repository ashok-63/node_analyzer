const { client } = require("../../helper/helperService");

async function deleteCustomeQuery(body) {

    try {
        const deletquery = `DELETE FROM queries WHERE id = '${body}' `;
        const result = await client.command({
            query: deletquery,
        });
        return { status: true, msg: "Success", result: result };
    } catch (error) {
        console.error('Query failed:', error);
        return { status: false, msg: "error", result: error };
    }
}

module.exports = { deleteCustomeQuery }