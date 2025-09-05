const mysql = require('mysql');
const dotenv = require('dotenv');
dotenv.config(); 

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 3306, // Default MySQL port is 3306
}); 

db.connect((err) => {
  console.log('DB Password:', process.env.DB_PASSWORD);

  if (err) {
    console.error('MySQL connection error:', err);
    return;
  }
  console.log('Connected to MySQL');
});

module.exports = db;
