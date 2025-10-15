const mongoose = require("mongoose");
const schemeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  eligibility: {
    incomeLimit: Number,
    gender: String,
    state: String,
    casteCategory: {
      type: [String], // multiple allowed, e.g. ["SC", "ST"]
      enum: ["SC", "ST", "OBC", "General", "EWS"]
    },
    ageRange: { min: Number, max: Number }
  },
  department: String
}, { timestamps: true });
module.exports = mongoose.model("Schemes",schemeSchema);