const Transaction = require("../models/Transaction");

exports.list = async (req, res, next) => {
  try {
    const filter = { user: req.userId };
    if (req.query.type && ["income", "expense"].includes(req.query.type)) filter.type = req.query.type;
    if (req.query.from || req.query.to) {
      filter.date = {};
      if (req.query.from) filter.date.$gte = new Date(req.query.from + "T00:00:00");
      if (req.query.to) filter.date.$lte = new Date(req.query.to + "T23:59:59.999");
    }
    if (req.query.category) filter.category = req.query.category;
    const rows = await Transaction.find(filter).sort({ date: -1, createdAt: -1 });
    res.json({ transactions: rows });
  } catch (e) { next(e); }
};

exports.create = async (req, res, next) => {
  try {
    const { type, title, category, amount, date, note } = req.body;
    if (!["income", "expense"].includes(type) || !title || !category || !(Number(amount) > 0) || !date)
      return res.status(400).json({ message: "Please provide valid transaction details" });
    const row = await Transaction.create({ user: req.userId, type, title, category, amount: Number(amount), date, note: note || "" });
    res.status(201).json({ transaction: row });
  } catch (e) { next(e); }
};

exports.update = async (req, res, next) => {
  try {
    const allowed = ["type", "title", "category", "amount", "date", "note"];
    const update = {};
    allowed.forEach(k => { if (req.body[k] !== undefined) update[k] = req.body[k]; });
    if (update.amount !== undefined) update.amount = Number(update.amount);
    const row = await Transaction.findOneAndUpdate({ _id: req.params.id, user: req.userId }, update, { new: true, runValidators: true });
    if (!row) return res.status(404).json({ message: "Transaction not found" });
    res.json({ transaction: row });
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    const row = await Transaction.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!row) return res.status(404).json({ message: "Transaction not found" });
    res.json({ message: "Transaction deleted" });
  } catch (e) { next(e); }
};
