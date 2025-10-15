const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
  aadhaarNumber: { type: String, required: true, unique: true },
  password: { type: String }, 
  name: { type: String, required: true },
  dob: Date,
  gender: String,
  casteCategory: {
    type: String,
    enum: ["SC", "ST", "OBC", "General", "EWS"],
    required: true
  },
  income: Number,
  address: {
    state: String,
    district: String,
    village: String,
    pincode: String
  },
  familyDetails: [
    {
      relation: String,
      name: String,
      age: Number,
      occupation: String
    }
  ],
  eligibleSchemes: [{ type: mongoose.Schema.Types.ObjectId, ref: "Scheme" }],
  role: { type: String, default: "user" },
}, { timestamps: true });

module.exports =  mongoose.model("User", userSchema);