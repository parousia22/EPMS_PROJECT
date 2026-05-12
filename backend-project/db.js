const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'epms',
});

connection.connect((err) => {
  if (err) {
    console.error('database connection failed:', err.message);
    return;
  }
  console.log('connected to mysql database (epms)');
});

module.exports = connection;
