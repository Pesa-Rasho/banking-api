const express = require('express');
const { createAccount, getAccount, getAccounts } = require('../controllers/accountController');
const { protect } = require('../middleware/auth');
const { accountValidation } = require('../middleware/validate');

const router = express.Router();

router.use(protect); // All account routes are protected

router.route('/')
    .get(getAccounts)
    .post(accountValidation, createAccount);

router.route('/:id')
    .get(getAccount);

module.exports = router;
