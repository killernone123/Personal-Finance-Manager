const Transaction = require("../models/Transaction");
const User = require("../models/User");

exports.getDashboard = async (req, res, next) => {
  try {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    const rows = await Transaction.find({ user: req.userId, date: { $gte: start, $lt: end } }).sort({ date: -1 });
    const income = rows.filter(x => x.type === "income").reduce((s, x) => s + x.amount, 0);
    const expenses = rows.filter(x => x.type === "expense").reduce((s, x) => s + x.amount, 0);
    const user = await User.findById(req.userId).select("monthlyBudget savingsTarget");
    const categoriesMap = {};
    rows.filter(x => x.type === "expense").forEach(x => categoriesMap[x.category] = (categoriesMap[x.category] || 0) + x.amount);
    const categories = Object.entries(categoriesMap).map(([category, amount]) => ({ category, amount })).sort((a,b) => b.amount-a.amount);
    res.json({
      summary: { income, expenses, balance: income - expenses, savings: Math.max(0, income - expenses), monthlyBudget: user.monthlyBudget, savingsTarget: user.savingsTarget },
      categories, recent: rows.slice(0, 7)
    });
  } catch (e) { next(e); }
};
