const express = require('express');
const db = require('../db');

const router = express.Router();

// get all employees (with department name)
router.get('/', (req, res) => {
  const sql = `
    select e.*, d.departement_name
    from employee e
    join department d on e.departement_code = d.departement_code
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: 'database error', error: err });
    res.json(results);
  });
});

// insert an employee
router.post('/', (req, res) => {
  const { first_name, last_name, position, address, telephone, gender, hired_date, departement_code } = req.body;
  if (!first_name || !last_name || !position || !address || !telephone || !gender || !hired_date || !departement_code)
    return res.status(400).json({ message: 'all fields are required' });

  const sql = `
    insert into employee (first_name, last_name, position, address, telephone, gender, hired_date, departement_code)
    values (?, ?, ?, ?, ?, ?, ?, ?)
  `;
  db.query(sql, [first_name, last_name, position, address, telephone, gender, hired_date, departement_code], (err, result) => {
    if (err) return res.status(500).json({ message: 'failed to insert employee', error: err });
    res.status(201).json({ message: 'employee added successfully', employee_number: result.insertId });
  });
});

module.exports = router;
