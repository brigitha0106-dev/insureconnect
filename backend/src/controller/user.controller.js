const userService = require('../services/user.services');
const { users } = require('../models/user');

// ── REGISTER ───────────────────────────────────────────
const AddUser = async (req, res) => {
    try {
        const result = await userService.AddUser(req.body);
        res.status(201).json(result);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// ── LOGIN ──────────────────────────────────────────────
const LoginUser = async (req, res) => {
    try {
        const result = await userService.LoginUser(req.body);
        res.status(200).json(result);
    } catch (err) {
        res.status(401).json({ error: err.message });
    }
};

// ── RESET PASSWORD ─────────────────────────────────────
const ResetPassword = async (req, res) => {
    try {
        const { email, newPassword } = req.body;
        const result = await userService.ResetPassword(email, newPassword);
        res.status(200).json(result);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// ── GET ALL USERS (ADMIN) ─────────────────────────────
const GetAllUsers = async (req, res) => {
    try {
        const result = await userService.GetAllUsers();
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// ── GET MY PROFILE (CLIENT OR AGENT) ──────────────────
const GetMyProfile = async (req, res) => {
    try {
        const user = await users
            .findById(req.user.id)
            .select('-password');

        if (!user) {
            return res.status(404).json({ msg: "User not found" });
        }

        res.status(200).json(user);
    } catch (err) {
        console.log("Profile Error:", err);
        res.status(500).json({ error: err.message });
    }
};

module.exports = {AddUser, LoginUser,  ResetPassword,  GetAllUsers, GetMyProfile};