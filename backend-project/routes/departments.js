const express = require('express');
const db = require('../db');

const router = express.Router();

// get all departments
router.get('/', (req, res) => {
  db.query('select * from department', (err, results) => {
    if (err) return res.status(500).json({ message: 'database error', error: err });
    res.json(results);
  });
});

// insert a department
router.post('/', (req, res) => {
  const { departement_code, departement_name, gross_salary } = req.body;
  if (!departement_code || !departement_name || !gross_salary)
    return res.status(400).json({ message: 'all fields are required' });

  const sql = 'insert into department (departement_code, departement_name, gross_salary) values (?, ?, ?)';
  db.query(sql, [departement_code, departement_name, gross_salary], (err, result) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY')
        return res.status(409).json({ message: 'department code already exists' });
      return res.status(500).json({ message: 'failed to insert department', error: err });
    }
    res.status(201).json({ message: 'department added successfully', affectedRows: result.affectedRows });
  });
});

module.exports = router;
