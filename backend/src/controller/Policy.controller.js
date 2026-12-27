const policyService = require('../services/policy.services');

const SeedPolicies = async (req, res) => {
    try {
        const result = await policyService.SeedPolicies();
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const GetPolicies = async (req, res) => {
    try {
        const result = await policyService.GetPolicies(req.query);
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = { SeedPolicies, GetPolicies };
