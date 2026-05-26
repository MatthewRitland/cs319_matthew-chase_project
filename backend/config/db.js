const mysql = require("mysql2/promise");
const db = mysql.createPool({
  host: "127.0.0.1",
  user: "secoms319",
  password: "secoms319",
  database: "secoms319",
});
module.exports = db;
