const { users, UserDetails, AgentProfile } = require('../models/user');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const secret_key = process.env.JWT_SECRET;

// REGISTER
const AddUser = async (data) => {
    let { userid, name, email, password, role, phone, address, country, zip, gender, languages } = data;

    const existing = await users.findOne({ $or: [{ email: email.toLowerCase() }, { userid }] });
    if (existing) throw new Error('Email or User ID already registered');

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await users.create({
        userid,
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        role: role.toLowerCase(),
        phone: phone || ''
    });

    await UserDetails.create({
        userId: newUser._id,
        gender,
        address,
        country,
        zip,
        languages: languages || []
    });

    // Create empty agent profile if role is agent
    if (role.toLowerCase() === 'agent') {
        await AgentProfile.create({ userId: newUser._id });
    }

    const token = jwt.sign({ id: newUser._id, role: newUser.role }, secret_key, { expiresIn: '7d' });

    return {
        message: 'Account created successfully',
        token,
        user: { id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role }
    };
};

// LOGIN
const LoginUser = async (data) => {
    const { email, password } = data;

    const user = await users.findOne({ email: email.toLowerCase() });
    if (!user) throw new Error('Invalid email or password');

    if (!user.status) throw new Error('Account is disabled');

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error('Invalid email or password');

    const token = jwt.sign({ id: user._id, role: user.role }, secret_key, { expiresIn: '7d' });

    return {
        message: 'Login successful',
        token,
        user: { id: user._id, name: user.name, email: user.email, role: user.role }
    };
};

// FORGOT PASSWORD / RESET
const ResetPassword = async (email, newPassword) => {
    const user = await users.findOne({ email: email.toLowerCase() });
    if (!user) throw new Error('Email not found');

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    return { message: 'Password reset successful' };
};

// GET ALL USERS (admin)
const GetAllUsers = async () => {
    return await users.find({}, '-password');
};

module.exports = { AddUser, LoginUser, ResetPassword, GetAllUsers };