// ================================
// IMPORT MYSQL PACKAGE
// ================================

const mysql = require("mysql2");


// ================================
// DATABASE CONNECTION
// ================================

const db = mysql.createConnection({

    host: process.env.DB_HOST || "localhost",

    user: process.env.DB_USER || "root",

    password: process.env.DB_PASSWORD || "",

    database: process.env.DB_NAME || "ecommerce_db"

});


// ================================
// CONNECT DATABASE
// ================================

db.connect((error) => {

    // Connection Failed
    if(error){

        console.log(
            "Database Connection Failed"
        );

        console.log(error);

    }

    // Connection Success
    else{

        console.log(
            "MYSQL Connected Successfully"
        );

    }

});


// ================================
// EXPORT DATABASE
// ================================

module.exports = db;
