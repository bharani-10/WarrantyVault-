const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

const createToken = (user) => jwt.sign({ id: user._id, name: user.name, email: user.email }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

const publicUser = (user) => ({ id: user._id, name: user.name, email: user.email, createdAt: user.createdAt, updatedAt: user.updatedAt });

const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) return res.status(409).json({ success: false, message: 'Email is already registered' });

  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email: email.toLowerCase(), password: hashedPassword });
  res.status(201).json({ success: true, token: createToken(user), user: publicUser(user) });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  }
  res.json({ success: true, token: createToken(user), user: publicUser(user) });
});

const me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  res.json({ success: true, user: publicUser(user) });
});

const updateProfile = asyncHandler(async (req, res) => {
  const { name, email } = req.body;
  const normalizedEmail = email.toLowerCase();
  const duplicate = await User.findOne({ email: normalizedEmail, _id: { $ne: req.user.id } });
  if (duplicate) return res.status(409).json({ success: false, message: 'Email is already in use' });

  const user = await User.findByIdAndUpdate(req.user.id, { name, email: normalizedEmail }, { new: true, runValidators: true });
  res.json({ success: true, token: createToken(user), user: publicUser(user) });
});

const changePassword = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select('+password');
  if (!user || !(await bcrypt.compare(req.body.currentPassword, user.password))) {
    return res.status(401).json({ success: false, message: 'Current password is incorrect' });
  }
  user.password = await bcrypt.hash(req.body.newPassword, 12);
  await user.save();
  res.json({ success: true, message: 'Password changed successfully' });
});

module.exports = { register, login, me, updateProfile, changePassword, publicUser };
