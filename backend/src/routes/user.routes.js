const router = require('express').Router();
const userController = require('../controller/user.controller');
const agentController = require('../controller/Agent.controller');
const policyController = require('../controller/Policy.controller');
const { verifyToken, isAdmin, isAgent } = require('../middleware/middleware');
const { users, UserDetails, InsuranceRequest } = require('../models/user');
const Policy = require('../models/policy');
const Company = require('../models/company');

// ── AUTH ──────────────────────────────────────────────
router.post('/v1/user/register', userController.AddUser);
router.post('/v1/user/login', userController.LoginUser);
router.post('/v1/user/reset-password', userController.ResetPassword);

// ── ADMIN ─────────────────────────────────────────────
router.get('/v1/admin/users', isAdmin, userController.GetAllUsers);

// ── CLIENT PROFILE ────────────────────────────────────
router.get('/v1/client/profile', verifyToken, async (req, res) => {
    try {
        const user = await users.findById(req.user.id, '-password');
        const details = await UserDetails.findOne({ userId: req.user.id });
        res.json({ ...user.toObject(), details });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/v1/client/profile', verifyToken, async (req, res) => {
    try {
        const { name, phone, country, address, zip } = req.body;
        await users.findByIdAndUpdate(req.user.id, { name, phone });
        await UserDetails.findOneAndUpdate(
            { userId: req.user.id },
            { country, address, zip },
            { upsert: true }
        );
        res.json({ message: 'Profile updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ── INSURANCE REQUEST ─────────────────────────────────
router.post('/v1/request', verifyToken, async (req, res) => {
    try {
        const { type, agentId, description } = req.body;
        const request = await InsuranceRequest.create({
            clientId: req.user.id,
            agentId: agentId || null,
            type,
            description
        });
        res.status(201).json({ message: 'Request submitted', request });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// Agent gets their requests
router.get('/v1/agent/requests', isAgent, async (req, res) => {
    try {
        const requests = await InsuranceRequest.find({ agentId: req.user.id })
            .populate('clientId', 'name email').sort({ createdAt: -1 });
        res.json(requests);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Agent responds to a request
router.post('/v1/agent/requests/:id/respond', isAgent, async (req, res) => {
    try {
        const { response } = req.body;
        const request = await InsuranceRequest.findOneAndUpdate(
            { _id: req.params.id, agentId: req.user.id },
            { agentResponse: response, status: 'responded', respondedAt: new Date() },
            { new: true }
        ).populate('clientId', 'name email');
        if (!request) return res.status(404).json({ error: 'Request not found' });
        res.json({ message: 'Response sent', request });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Client sees their requests
router.get('/v1/client/requests', verifyToken, async (req, res) => {
    try {
        const requests = await InsuranceRequest.find({ clientId: req.user.id })
            .populate('agentId', 'name email').sort({ createdAt: -1 });
        res.json(requests);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Admin: Add policy
router.post('/v1/admin/policies', isAdmin, async (req, res) => {
    try {
        const policy = await Policy.create(req.body);
        res.status(201).json(policy);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Admin: Edit policy
router.put('/v1/admin/policies/:id', isAdmin, async (req, res) => {
    try {
        const policy = await Policy.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(policy);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Admin: Delete policy
router.delete('/v1/admin/policies/:id', isAdmin, async (req, res) => {
    try {
        await Policy.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Admin: All requests
router.get('/v1/admin/requests', isAdmin, async (req, res) => {
    try {
        const requests = await InsuranceRequest.find()
            .populate('clientId', 'name email')
            .populate('agentId', 'name email')
            .sort({ createdAt: -1 });
        res.json(requests);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// Admin: Deactivate user
router.patch('/v1/admin/users/:id/deactivate', isAdmin, async (req, res) => {
    try {
        await users.findByIdAndUpdate(req.params.id, { status: false });
        res.json({ message: 'User deactivated' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});
// ── COMPANIES ─────────────────────────────────────────
router.get('/v1/companies', verifyToken, async (req, res) => {
    try {
        const companies = await Company.find({ isActive: true }).sort({ name: 1 });
        res.json(companies);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/v1/admin/companies', isAdmin, async (req, res) => {
    try {
        const company = await Company.create({ name: req.body.name });
        res.status(201).json(company);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/v1/admin/companies/:id', isAdmin, async (req, res) => {
    try {
        const company = await Company.findByIdAndUpdate(req.params.id, { name: req.body.name }, { new: true });
        res.json(company);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/v1/admin/companies/:id', isAdmin, async (req, res) => {
    try {
        await Company.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});
// Client: Close a request
router.patch('/v1/client/requests/:id/close', verifyToken, async (req, res) => {
    try {
        const request = await InsuranceRequest.findOneAndUpdate(
            { _id: req.params.id, clientId: req.user.id },
            { status: 'closed' },
            { new: true }
        );
        if (!request) return res.status(404).json({ error: 'Request not found' });
        res.json({ message: 'Request closed', request });
    } catch (err) { res.status(500).json({ error: err.message }); }
});
// ── AGENT PROFILE ─────────────────────────────────────
router.get('/v1/agent/profile', isAgent, agentController.GetMyProfile);
router.post('/v1/agent/profile', isAgent, agentController.SaveProfile);

// ── BROWSE AGENTS (clients) ───────────────────────────
router.get('/v1/agents', verifyToken, agentController.GetAllAgents);

// ── POLICIES ──────────────────────────────────────────
router.get('/v1/policies/seed', policyController.SeedPolicies);
router.get('/v1/policies', verifyToken, policyController.GetPolicies);

module.exports = router;