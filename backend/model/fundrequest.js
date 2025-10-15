const mongoose = reqire("mongoose");

const fundRequestSchema = new mongoose.Schema({
  officer: { type: mongoose.Schema.Types.ObjectId, ref: "Officer" },
  village: String,
  fundRequired: Number,
  reason: String,
  status: { type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending" },
  surveyRef: { type: mongoose.Schema.Types.ObjectId, ref: "GramSurvey" }
}, { timestamps: true });

module.exports = mongoose.model("FundRequest", fundRequestSchema);
