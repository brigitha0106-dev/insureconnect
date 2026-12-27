const mongoose = require('mongoose');

const policySchema = new mongoose.Schema({
    policyName: { type: String, required: true },
    type: { type: String, enum: ['Life', 'Health', 'Vehicle'], required: true },
    premium: { type: Number, required: true },
    coverageDetails: {
        amount: { type: Number },
        tenureYears: { type: Number },
        bonus: { type: Number, default: 0 }
    },
    benefits: [{ type: String }],
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

const Policy = mongoose.model('Policy', policySchema);
module.exports = Policy;