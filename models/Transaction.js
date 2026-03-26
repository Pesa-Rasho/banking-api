const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ['deposit', 'withdraw', 'transfer'],
        required: true
    },
    amount: {
        type: Number,
        required: [true, 'Transaction amount is required'],
        min: [0.01, 'Amount must be at least 0.01']
    },
    sender: {
        type: mongoose.Schema.ObjectId,
        ref: 'Account',
        required: function() {
            return this.type === 'withdraw' || this.type === 'transfer';
        }
    },
    receiver: {
        type: mongoose.Schema.ObjectId,
        ref: 'Account',
        required: function() {
            return this.type === 'transfer' || this.type === 'deposit';
        }
    },
    description: {
        type: String,
        maxlength: 100
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Transaction', TransactionSchema);
