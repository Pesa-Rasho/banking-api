const mongoose = require('mongoose');
const Transaction = require('../models/Transaction');
const Account = require('../models/Account');

// @desc    Deposit money
// @route   POST /api/transactions/deposit
// @access  Private
exports.deposit = async (req, res, next) => {
    const session = process.env.NODE_ENV === 'test' ? null : await mongoose.startSession();
    if (session) session.startTransaction();
    try {
        const { accountNumber, amount, description } = req.body;

        const account = await Account.findOne({ accountNumber }).session(session);

        if (!account) {
             throw new Error('Account not found');
        }

        // Update balance
        account.balance += amount;
        await account.save({ session });

        // Record transaction
        const transaction = await Transaction.create([{
            type: 'deposit',
            amount,
            receiver: account._id,
            description
        }], session ? { session } : {});

        if (session) {
            await session.commitTransaction();
            session.endSession();
        }

        res.status(200).json({
            success: true,
            data: transaction[0]
        });
    } catch (err) {
        if (session) {
            await session.abortTransaction();
            session.endSession();
        }
        next(err);
    }
};

// @desc    Withdraw money
// @route   POST /api/transactions/withdraw
// @access  Private
exports.withdraw = async (req, res, next) => {
    const session = process.env.NODE_ENV === 'test' ? null : await mongoose.startSession();
    if (session) session.startTransaction();
    try {
        const { accountNumber, amount, description } = req.body;

        const account = await Account.findOne({ accountNumber }).session(session);

        if (!account) {
            throw new Error('Account not found');
        }

        // Check ownership
        if (account.user.toString() !== req.user.id) {
            throw new Error('Not authorized to access this account');
        }

        // Check balance
        if (account.balance < amount) {
            throw new Error('Insufficient balance');
        }

        // Update balance
        account.balance -= amount;
        await account.save({ session });

        // Record transaction
        const transaction = await Transaction.create([{
            type: 'withdraw',
            amount,
            sender: account._id,
            description
        }], session ? { session } : {});

        if (session) {
            await session.commitTransaction();
            session.endSession();
        }

        res.status(200).json({
            success: true,
            data: transaction[0]
        });
    } catch (err) {
        if (session) {
            await session.abortTransaction();
            session.endSession();
        }
        next(err);
    }
};

// @desc    Transfer money
// @route   POST /api/transactions/transfer
// @access  Private
exports.transfer = async (req, res, next) => {
    const session = process.env.NODE_ENV === 'test' ? null : await mongoose.startSession();
    if (session) session.startTransaction();
    try {
        const { fromAccountNumber, toAccountNumber, amount, description } = req.body;

        const senderAccount = await Account.findOne({ accountNumber: fromAccountNumber }).session(session);
        const receiverAccount = await Account.findOne({ accountNumber: toAccountNumber }).session(session);

        if (!senderAccount || !receiverAccount) {
            throw new Error('One or both accounts not found');
        }

        // Check ownership
        if (senderAccount.user.toString() !== req.user.id) {
            throw new Error('Not authorized to transfer from this account');
        }

        // Check balance
        if (senderAccount.balance < amount) {
            throw new Error('Insufficient balance');
        }

        // Update balances
        senderAccount.balance -= amount;
        receiverAccount.balance += amount;

        await senderAccount.save({ session });
        await receiverAccount.save({ session });

        // Record transaction
        const transaction = await Transaction.create([{
            type: 'transfer',
            amount,
            sender: senderAccount._id,
            receiver: receiverAccount._id,
            description
        }], session ? { session } : {});

        if (session) {
            await session.commitTransaction();
            session.endSession();
        }

        res.status(200).json({
            success: true,
            data: transaction[0]
        });
    } catch (err) {
        if (session) {
            await session.abortTransaction();
            session.endSession();
        }
        next(err);
    }
};

// @desc    Get transaction history
// @route   GET /api/transactions/history/:accountNumber
// @access  Private
exports.getHistory = async (req, res, next) => {
    try {
        const account = await Account.findOne({ accountNumber: req.params.accountNumber });

        if (!account) {
            return res.status(404).json({ success: false, error: 'Account not found' });
        }

        // Check ownership
        if (account.user.toString() !== req.user.id) {
            return res.status(401).json({ success: false, error: 'Not authorized to access this account history' });
        }

        const transactions = await Transaction.find({
            $or: [
                { sender: account._id },
                { receiver: account._id }
            ]
        }).sort('-timestamp');

        res.status(200).json({
            success: true,
            count: transactions.length,
            data: transactions
        });
    } catch (err) {
        next(err);
    }
};
