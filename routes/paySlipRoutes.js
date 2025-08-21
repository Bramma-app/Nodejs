const express = require('express');
const router = express.Router();
const payslipController = require('../controllers/paySlipController');

// GET all payslips for employee
router.get('/:id/payslips', payslipController.getPayslips);

// ADD payslip for employee
router.post('/:id/payslips', payslipController.addPayslip);

module.exports = router;
