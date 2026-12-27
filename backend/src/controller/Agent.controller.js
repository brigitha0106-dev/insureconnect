const agentService = require('../services/Agent.services');

const SaveProfile = async (req, res) => {
    try {
        const result = await agentService.SaveAgentProfile(req.user.id, req.body);
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const GetMyProfile = async (req, res) => {
    try {
        const result = await agentService.GetAgentProfile(req.user.id);
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const GetAllAgents = async (req, res) => {
    try {
        const result = await agentService.GetAllAgents(req.query);
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = { SaveProfile, GetMyProfile, GetAllAgents };
