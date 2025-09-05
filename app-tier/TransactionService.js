const dbcreds = require('./DbConfig');
const mysql = require('mysql');

const con = mysql.createConnection({
    host: dbcreds.DB_HOST,
    user: dbcreds.DB_USER,
    password: dbcreds.DB_PWD,
    database: dbcreds.DB_DATABASE
});

function addTransaction(amount, desc, callback) {
    const sql = `INSERT INTO transactions (amount, description) VALUES (?, ?)`;
    con.query(sql, [amount, desc], function(err, result) {
        if (err) {
            console.error("Error inserting transaction:", err);
            return callback(err, null);
        }
        console.log("Transaction added:", result.insertId);
        callback(null, result);
    });
}
// function addTransaction(amount,desc){
//     var mysql = `INSERT INTO \`transactions\` (\`amount\`, \`description\`) VALUES ('${amount}','${desc}')`;
//     con.query(mysql, function(err,result){
//         if (err) throw err;
//         console.log("Adding to the table should have worked");
//     }) 
//     return 200;
// }


function getAllTransactions(callback){
    var mysql = "SELECT * FROM transactions";
    con.query(mysql, function(err, result){
        if (err) {
            console.error("Error fetching transactions:", err);
            return callback(err, null);
        }
        console.log("Getting all transactions...");
        return callback(null, result);
    });
}

function findTransactionById(id,callback){
    var mysql = `SELECT * FROM transactions WHERE id = ${id}`;
    con.query(mysql, function(err,result){
        if (err) throw err;
        console.log(`retrieving transactions with id ${id}`);
        return(callback(result));
    }) 
}

function deleteAllTransactions(callback){
    var mysql = "DELETE FROM transactions";
    con.query(mysql, function(err,result){
        if (err) throw err;
        console.log("Deleting all transactions...");
        return(callback(result));
    }) 
}

function deleteTransactionById(id, callback){
    var mysql = `DELETE FROM transactions WHERE id = ${id}`;
    con.query(mysql, function(err,result){
        if (err) throw err;
        console.log(`Deleting transactions with id ${id}`);
        return(callback(result));
    }) 
}


module.exports = {addTransaction ,getAllTransactions, deleteAllTransactions, deleteAllTransactions, findTransactionById, deleteTransactionById};







