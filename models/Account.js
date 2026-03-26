const mongoose = require('mongoose');

const AccountSchema = new mongoose.Schema({
    accountNumber: {
        type: String,
        required: [true, 'Account number is required'],
        unique: true
    },
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    balance: {
        type: Number,
        default: 0,
        min: [0, 'Balance cannot be negative']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Account', AccountSchema);
