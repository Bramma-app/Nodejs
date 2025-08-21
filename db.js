const mysql = require('mysql');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',      // your MySQL username
  password: '',      // your MySQL password
  database: 'mydb' // your DB name
});

db.connect(err => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('✅ Connected to MySQL');
});

module.exports = db;