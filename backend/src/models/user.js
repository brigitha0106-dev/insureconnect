const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    userid: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['agent', 'client', 'admin'], required: true },
    phone: { type: String },
    status: { type: Boolean, default: true },
}, { timestamps: true });

const userDetailsSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'users', required: true },
    gender: { type: String, enum: ['Male', 'Female', 'Other'] },
    address: { type: String },
    country: { type: String },
    zip: { type: String },
    languages: [{ type: String }],
    isVerified: { type: Boolean, default: false }
}, { timestamps: true });

const agentProfileSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'users', required: true },
    phone: { type: String },
    licenseNumber: { type: String },
    about: { type: String },
    city: { type: String },
    insuranceTypes: [{ type: String }],
    experience: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: false },
    company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', default: null },
}, { timestamps: true });

const insuranceRequestSchema = new mongoose.Schema({
    clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'users', required: true },
    agentId: { type: mongoose.Schema.Types.ObjectId, ref: 'users' },
    type: { type: String, required: true },
    description: { type: String },
    status: { type: String, enum: ['pending', 'responded', 'closed'], default: 'pending' },
    documents: [{ type: String }],
    agentResponse: { type: String, default: null },
    respondedAt: { type: Date, default: null },
}, { timestamps: true });

const quoteSchema = new mongoose.Schema({
    agentId: { type: mongoose.Schema.Types.ObjectId, ref: 'users', required: true },
    clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'users', required: true },
    requestId: { type: mongoose.Schema.Types.ObjectId, ref: 'InsuranceRequest' },
    amount: { type: Number, required: true },
    details: { type: String },
    status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
}, { timestamps: true });

const users = mongoose.model('users', userSchema);
const UserDetails = mongoose.model('UserDetails', userDetailsSchema);
const AgentProfile = mongoose.model('AgentProfile', agentProfileSchema);
const InsuranceRequest = mongoose.model('InsuranceRequest', insuranceRequestSchema);
const Quote = mongoose.model('Quote', quoteSchema);

module.exports = { users, UserDetails, AgentProfile, InsuranceRequest, Quote };
