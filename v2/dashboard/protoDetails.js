const { client } = require("../../helper/helperService");
const { formatDate } = require("./getDestinationTabledata");

async function portoDetails(CorpID, id) {
    try {
        var today = new Date();
        var formattedToday = formatDate(today);
        var tomorrow = new Date();
        tomorrow.setDate(today.getDate() + 1);
        var formattedTomorrow = formatDate(tomorrow);
        const corpCondition = (CorpID && CorpID.trim() !== '') ? ` AND corp_id = '${CorpID}'` : '';

        var sql = `SELECT proto, COUNT(*) AS hits,
              ROUND(SUM(sentbyte + rcvdbyte) / 1048576, 2) AS total_bytes_mb
               FROM forward 
               WHERE dstip = '${id}' AND datetime BETWEEN '${formattedToday}' AND '${formattedTomorrow}'
               ${corpCondition} GROUP BY proto  ORDER BY hits DESC;`

               console.log("sql======");
               console.log(sql);
               
        var result = await client.query({ query: sql, format: 'JSONEachRow' }).then(res => res.json());

        return ({
            status: true,
            msg: "success",
            result: result
        })
    } catch (error) {
        console.log(error);
        return ({
            status: false,
            msg: "Something went Wrong",
        })
    }
}




module.exports = { portoDetails }    