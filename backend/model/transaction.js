const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
  fundRequest: { type: mongoose.Schema.Types.ObjectId, ref: "FundRequest" },
  amount: Number,
  approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" },
  date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model("Transaction", transactionSchema);