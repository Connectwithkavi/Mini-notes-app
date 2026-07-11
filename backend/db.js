const mysql = require("mysql2");

function connectWithRetry() {
  const db = mysql.createConnection({
    host: "mysql",
    port: 3306,
    user: "root",
    password: "root",
    database: "notesdb",
  });

  db.connect((err) => {
    if (err) {
      console.log("Waiting for MySQL...");
      console.log(err.message);
      setTimeout(connectWithRetry, 5000);
    } else {
      console.log("✅ Connected to MySQL");
    }
  });

  return db;
}

const db = connectWithRetry();

module.exports = db;
