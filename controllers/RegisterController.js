const bcrypt = require('bcrypt');
const db = require('../db'); // your MySQL connection

// REGISTER
exports.register = (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    // Check if email already exists
    db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });

        if (results.length > 0) {
            return res.status(400).json({ message: "Email already exists" });
        }

        // Hash password
        bcrypt.hash(password, 10, (err, hash) => {
            if (err) return res.status(500).json({ error: err.message });

            db.query(
                'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
                [name, email, hash],
                (err, results) => {
                    if (err) return res.status(500).json({ error: err.message });

                    return res.status(201).json({ message: "User registered successfully" });
                }
            );
        });
    });
};