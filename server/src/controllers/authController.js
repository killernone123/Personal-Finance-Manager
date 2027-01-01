const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const tokenFor = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });

exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: "Name, email and password are required" });
    if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 characters" });
    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(409).json({ message: "Email already registered" });
    const hash = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, password: hash });
    res.status(201).json({ token: tokenFor(user._id), user: { id: user._id, name: user.name, email: user.email, monthlyBudget: user.monthlyBudget, savingsTarget: user.savingsTarget } });
  } catch (e) { next(e); }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || "").toLowerCase() });
    if (!user || !(await bcrypt.compare(password || "", user.password))) return res.status(401).json({ message: "Invalid email or password" });
    res.json({ token: tokenFor(user._id), user: { id: user._id, name: user.name, email: user.email, monthlyBudget: user.monthlyBudget, savingsTarget: user.savingsTarget } });
  } catch (e) { next(e); }
};

exports.me = async (req, res, next) => {
  try {
    const u = await User.findById(req.userId).select("-password");
    if (!u) return res.status(404).json({ message: "User not found" });
    res.json({ user: { id: u._id, name: u.name, email: u.email, monthlyBudget: u.monthlyBudget, savingsTarget: u.savingsTarget } });
  } catch (e) { next(e); }
};
