const { AgentProfile, users } = require('../models/user');

// Save/update agent's own profile
const SaveAgentProfile = async (userId, data) => {
    const { name, phone, licenseNumber, about, city, company, insuranceTypes, experience } = data;

    // Update name in users collection
    await users.findByIdAndUpdate(userId, { name, phone });

    // Upsert agent profile
    const profile = await AgentProfile.findOneAndUpdate(
        { userId },
        { phone, licenseNumber, about, city, company, insuranceTypes, experience, isPublished: true },
        { upsert: true, new: true }
    );

    return { message: 'Profile saved successfully', profile };
};

// Get agent's own profile (for agentpf.html)
const GetAgentProfile = async (userId) => {
    const user = await users.findById(userId, '-password');
    const profile = await AgentProfile.findOne({ userId }).populate('company', 'name');
    return { user, profile };
};

// Get all published agents (for agents.html - clients browse)
const GetAllAgents = async (query) => {
    const filter = { isPublished: true };

    if (query.city) filter.city = query.city;
    if (query.type) filter.insuranceTypes = query.type;

    const profiles = await AgentProfile.find(filter)
        .populate('userId', '-password')
        .populate('company', 'name');

    // Apply name search filter after populating
    let result = profiles;
    if (query.search) {
        result = profiles.filter(p =>
            p.userId && p.userId.name.toLowerCase().includes(query.search.toLowerCase())
        );
    }

    return result;
};

module.exports = { SaveAgentProfile, GetAgentProfile, GetAllAgents };