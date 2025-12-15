const mysql = require("mysql2");
const util = require("util");
const key = require("../config/key");
const options = {
  host: key.MYSQL_HOST,
  user: key.MYSQL_USER,
  password: key.MYSQL_PASSWORD,
  database: key.MYSQL_DATABASE,
  connectionLimit: 30,
  multipleStatements: true,
  waitForConnections: true,
  queueLimit: 0,
};

var pool = mysql.createPool(options);

pool.on("connection", function (connection) {
  connection.on("error", function (err) {
    console.error(new Date(), "MySQL error", err.code);
  });
  connection.on("close", function (err) {
    console.error(new Date(), "MySQL close", err);
  });
});

pool.on("error", function (err) {
  // console.error("Database connection error:", err);
  if (err.fatal) {
    // If it's a fatal error, recreate the pool after a delay
    console.error(new Date(), "MySQL fatal error", err);
    setTimeout(() => {
      pool = mysql.createPool(options);
    }, 3000); // wait 10 seconds before trying to recreate
  }
});
let query = util.promisify(pool.query).bind(pool);

let connection = pool;
module.exports = { query, connection };
