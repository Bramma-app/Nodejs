const db = require('../db');

exports.getPayslips = (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM payslips WHERE employee_id=?', [id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.addPayslip = (req, res) => {
  const { id } = req.params;
  const { month, basic, bonus, deductions } = req.body;
  db.query(
    'INSERT INTO payslips (employee_id, month, basic, bonus, deductions) VALUES (?, ?, ?, ?, ?)',
    [id, month, basic, bonus, deductions],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Payslip added', id: result.insertId });
    }
  );
};
