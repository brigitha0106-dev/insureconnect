const jwt = require('jsonwebtoken');
const { users } = require('../models/user');

const verifyToken = async (req, res, next) => {
    const token = req.headers['token'] || req.headers['authorization']?.split(' ')[1];
    if (!token) return res.status(401).json({ msg: 'No token provided' });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await users.findById(decoded.id).select('-password');
        if (!user || !user.status) return res.status(401).json({ msg: 'Unauthorized' });
        req.user = { id: user._id, role: user.role, email: user.email, name: user.name };
        next();
    } catch (err) {
        return res.status(401).json({ msg: 'Invalid or expired token' });
    }
};

const isAdmin = (req, res, next) => {
    verifyToken(req, res, () => {
        if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Admin access required' });
        next();
    });
};

const isAgent = (req, res, next) => {
    verifyToken(req, res, () => {
        if (req.user.role !== 'agent') return res.status(403).json({ msg: 'Agent access required' });
        next();
    });
};

const isClient = (req, res, next) => {
    verifyToken(req, res, () => {
        if (req.user.role !== 'client') return res.status(403).json({ msg: 'Client access required' });
        next();
    });
};

module.exports = { verifyToken, isAdmin, isAgent, isClient };