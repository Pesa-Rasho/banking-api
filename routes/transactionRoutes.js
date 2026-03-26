const express = require('express');
const { deposit, withdraw, transfer, getHistory } = require('../controllers/transactionController');
const { protect } = require('../middleware/auth');
const { transactionValidation, transferValidation } = require('../middleware/validate');

const router = express.Router();

router.use(protect); // All transaction routes are protected

router.post('/deposit', transactionValidation, deposit);
router.post('/withdraw', transactionValidation, withdraw);
router.post('/transfer', transferValidation, transfer);
router.get('/history/:accountNumber', getHistory);

module.exports = router;
