const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  salary: { type: Number, required: true },
  hireDate: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Employee', employeeSchema);