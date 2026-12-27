const Policy = require('../models/policy');

const SEED_DATA = [
    {
        policyName: "Life Secure Plan", type: "Life", premium: 12000,
        coverageDetails: { amount: 1000000, tenureYears: 20, bonus: true },
        benefits: ["Accidental Coverage", "Tax Benefits", "Maturity Benefit"]
    },
    {
        policyName: "Health Shield Plus", type: "Health", premium: 8000,
        coverageDetails: { amount: 500000, tenureYears: 5, bonus: false },
        benefits: ["Cashless Hospitalization", "Free Health Checkup"]
    },
    {
        policyName: "Vehicle Protect", type: "Vehicle", premium: 6000,
        coverageDetails: { amount: 300000, tenureYears: 3, bonus: false },
        benefits: ["Third-Party Liability", "Roadside Assistance"]
    },
    {
        policyName: "Family Life Cover", type: "Life", premium: 15000,
        coverageDetails: { amount: 1500000, tenureYears: 25, bonus: true },
        benefits: ["Child Education Benefit", "Accidental Rider", "Tax Benefits"]
    },
    {
        policyName: "Senior Health Care", type: "Health", premium: 10000,
        coverageDetails: { amount: 700000, tenureYears: 10, bonus: true },
        benefits: ["Pre-existing Disease Cover", "Annual Health Checkup", "Cashless Treatment"]
    },
    {
        policyName: "Premium Auto Shield", type: "Vehicle", premium: 9000,
        coverageDetails: { amount: 450000, tenureYears: 5, bonus: false },
        benefits: ["Zero Depreciation", "Engine Protection", "Roadside Assistance"]
    }
];

const SeedPolicies = async () => {
    const count = await Policy.countDocuments();
    if (count > 0) return { message: 'Policies already exist in database' };
    await Policy.insertMany(SEED_DATA);
    return { message: 'Policies seeded successfully' };
};

const GetPolicies = async (query) => {
    const filter = { isActive: true };
    if (query.type) filter.type = query.type;
    if (query.bonus === 'true') filter['coverageDetails.bonus'] = true;
    if (query.search) filter.policyName = { $regex: query.search, $options: 'i' };

    let policies = await Policy.find(filter);

    if (query.sort === 'premium') {
        policies = policies.sort((a, b) => a.premium - b.premium);
    }

    return policies;
};

module.exports = { SeedPolicies, GetPolicies };