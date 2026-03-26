const { validationResult, check } = require('express-validator');

// Logic for handling validation errors
const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            error: errors.array().map(err => err.msg).join(', ')
        });
    }
    next();
};

// Auth validation rules
exports.registerValidation = [
    check('name', 'Name is required').not().isEmpty(),
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 }),
    validate
];

exports.loginValidation = [
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password is required').exists(),
    validate
];

// Account validation rules
exports.accountValidation = [
    check('accountNumber', 'Account number is required').not().isEmpty(),
    validate
];

// Transaction validation rules
exports.transactionValidation = [
    check('amount', 'Amount must be positive').isFloat({ gt: 0 }),
    validate
];

exports.transferValidation = [
    check('amount', 'Amount must be positive').isFloat({ gt: 0 }),
    check('toAccountNumber', 'To account number is required').not().isEmpty(),
    validate
];
