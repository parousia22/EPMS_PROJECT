const express = require('express');
const db = require('../db');

const router = express.Router();

// get all salaries with employee and department details
router.get('/', (req, res) => {
  const sql = `
    select s.*, e.first_name, e.last_name, e.position, d.departement_name
    from salary s
    join employee e on s.employee_number = e.employee_number
    join department d on s.departement_code = d.departement_code
    order by s.month desc
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: 'database error', error: err });
    res.json(results);
  });
});

// get a single salary by id
router.get('/:id', (req, res) => {
  const sql = `
    select s.*, e.first_name, e.last_name, e.position, d.departement_name
    from salary s
    join employee e on s.employee_number = e.employee_number
    join department d on s.departement_code = d.departement_code
    where s.salary_id = ?
  `;
  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ message: 'database error', error: err });
    if (results.length === 0) return res.status(404).json({ message: 'salary record not found' });
    res.json(results[0]);
  });
});

// insert a salary
router.post('/', (req, res) => {
  const { gross_salary, total_deduction, month, employee_number, departement_code } = req.body;
  if (!gross_salary || !total_deduction || !month || !employee_number || !departement_code)
    return res.status(400).json({ message: 'all fields are required' });

  const net_salary = parseFloat(gross_salary) - parseFloat(total_deduction);
  const sql = `
    insert into salary (gross_salary, total_deduction, net_salary, month, employee_number, departement_code)
    values (?, ?, ?, ?, ?, ?)
  `;
  db.query(sql, [gross_salary, total_deduction, net_salary, month, employee_number, departement_code], (err, result) => {
    if (err) return res.status(500).json({ message: 'failed to insert salary', error: err });
    res.status(201).json({ message: 'salary added successfully', salary_id: result.insertId, net_salary });
  });
});

// update a salary
router.put('/:id', (req, res) => {
  const { gross_salary, total_deduction, month, employee_number, departement_code } = req.body;
  if (!gross_salary || !total_deduction || !month || !employee_number || !departement_code)
    return res.status(400).json({ message: 'all fields are required' });

  const net_salary = parseFloat(gross_salary) - parseFloat(total_deduction);
  const sql = `
    update salary
    set gross_salary = ?, total_deduction = ?, net_salary = ?, month = ?, employee_number = ?, departement_code = ?
    where salary_id = ?
  `;
  db.query(sql, [gross_salary, total_deduction, net_salary, month, employee_number, departement_code, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ message: 'failed to update salary', error: err });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'salary record not found' });
    res.json({ message: 'salary updated successfully', net_salary });
  });
});

// delete a salary
router.delete('/:id', (req, res) => {
  db.query('delete from salary where salary_id = ?', [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ message: 'failed to delete salary', error: err });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'salary record not found' });
    res.json({ message: 'salary deleted successfully' });
  });
});

module.exports = router;
