const mongoose = require("mongoose");

const officerSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  assignedVillages: [String]
}, { timestamps: true });

module.exports = mongoose.model("Officer", officerSchema);