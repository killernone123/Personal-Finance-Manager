const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  monthlyBudget: { type: Number, default: 15000 },
  savingsTarget: { type: Number, default: 25000 }
}, { timestamps: true });
module.exports = mongoose.model("User", userSchema);
