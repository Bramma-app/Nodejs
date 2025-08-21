const db = require('../db');

exports.getEmployees = (req, res) => {
  db.query('SELECT * FROM employees', (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.getEmployeeById = (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM employees WHERE id=?', [id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    if (result.length === 0) return res.status(404).json({ message: 'Not found' });
    res.json(result[0]);
  });
};

exports.addEmployee = (req, res) => {
  const { name, email, position } = req.body;
  db.query(
    'INSERT INTO employees (name, email, position) VALUES (?, ?, ?)',
    [name, email, position],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Employee added', id: result.insertId });
    }
  );
};

exports.updateEmployee = (req, res) => {
  const id  = req.query.params;
  const { name, email, position } = req.body;
  db.query(
    'UPDATE employees SET name=?, email=?, position=? WHERE id=?',
    [name, email, position, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: 'Employee updated' });
    }
  );
};

exports.deleteEmployee = (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM employees WHERE id=?', [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Employee deleted' });
  });
};
