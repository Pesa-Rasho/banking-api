const Account = require('../models/Account');

// @desc    Create bank account
// @route   POST /api/accounts
// @access  Private
exports.createAccount = async (req, res, next) => {
    try {
        const { accountNumber } = req.body;

        // Check if account already exists
        const existingAccount = await Account.findOne({ accountNumber });
        if (existingAccount) {
            return res.status(400).json({ success: false, error: 'Account number already exists' });
        }

        const account = await Account.create({
            accountNumber,
            user: req.user.id,
            balance: 0
        });

        res.status(201).json({
            success: true,
            data: account
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get account details
// @route   GET /api/accounts/:id
// @access  Private
exports.getAccount = async (req, res, next) => {
    try {
        const account = await Account.findById(req.params.id);

        if (!account) {
            return res.status(404).json({ success: false, error: 'Account not found' });
        }

        // Make sure user is account owner
        if (account.user.toString() !== req.user.id) {
            return res.status(401).json({ success: false, error: 'Not authorized to access this account' });
        }

        res.status(200).json({
            success: true,
            data: account
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get all user accounts
// @route   GET /api/accounts
// @access  Private
exports.getAccounts = async (req, res, next) => {
    try {
        const accounts = await Account.find({ user: req.user.id });

        res.status(200).json({
            success: true,
            count: accounts.length,
            data: accounts
        });
    } catch (err) {
        next(err);
    }
};
