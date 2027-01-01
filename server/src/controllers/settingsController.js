const User = require("../models/User");
exports.get = async (req, res, next) => {
  try {
    const u = await User.findById(req.userId).select("-password");
    res.json({ monthlyBudget: u.monthlyBudget, savingsTarget: u.savingsTarget });
  } catch (e) { next(e); }
};
exports.update = async (req, res, next) => {
  try {
    const update = {};
    if (req.body.monthlyBudget !== undefined) update.monthlyBudget = Math.max(0, Number(req.body.monthlyBudget));
    if (req.body.savingsTarget !== undefined) update.savingsTarget = Math.max(0, Number(req.body.savingsTarget));
    const u = await User.findByIdAndUpdate(req.userId, update, { new: true }).select("-password");
    res.json({ monthlyBudget: u.monthlyBudget, savingsTarget: u.savingsTarget });
  } catch (e) { next(e); }
};
