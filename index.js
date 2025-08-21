const express = require('express');
const mongoose = require('mongoose');
const Employee = require('./models/Employee');
const mysql=require('mysql');
const db = require('./db');
const app = express();
const cors= require('cors')
const PORT = 3000;
const employeeRoutes = require('./routes/employeeRoutes');
const payslipRoutes = require('./routes/paySlipRoutes');
const registerRoutes = require('./routes/registerRoutes');

app.use(cors({origin:["http://localhost:3001"]}))
// app.use(cors({origin:"*"}))
app.use(express.json());
mongoose.connect("mongodb+srv://Bramma:Bramma123@cluster0.aqeuv2z.mongodb.net/").then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));


app.use('/employees', employeeRoutes);
app.use('/employees', payslipRoutes);
app.use('/users',registerRoutes)

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
