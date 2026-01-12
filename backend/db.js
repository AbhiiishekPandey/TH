const mysql = require("mysql2"); // Using standard mysql2 as requested, but could upgrade to promise logic later

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "123456789",
    database: "garments_db",
});

db.connect((err) => {
    if (err) {
        console.error("❌ MySQL connection failed:", err.message);
        // Optional: Try creating the database if it doesn't exist? 
        // For now we just log the error.
        return;
    }
    console.log("✅ MySQL connected successfully");
});

module.exports = db;
