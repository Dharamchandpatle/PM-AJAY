const mongoose = require("mongoose");

const gramSurveySchema = new mongoose.Schema({
  villageName: { type: String, required: true },
  gramPanchayatName: String,
  district: String,
  state: String,
  population: Number,
  literacyRate: Number,

  // 💡 Detailed Infrastructure Data
  infrastructure: {
    roads: {
      puccaRoads: Number,   // in km
      kachchaRoads: Number, // in km
      streetLights: Boolean,
      drainageSystem: Boolean
    },
    waterSupply: {
      available: Boolean,
      type: { type: String, enum: ["Tap", "Handpump", "Well", "Mixed"] },
      householdsCovered: Number
    },
    electricity: {
      available: Boolean,
      householdsElectrified: Number,
      hoursOfSupply: Number
    },
    education: {
      primarySchools: Number,
      secondarySchools: Number,
      higherSecondarySchools: Number,
      college: Number
    },
    healthcare: {
      hospitalAvailable: Boolean,
      healthCenters: Number,
      doctorsAvailable: Number,
      nursesAvailable: Number
    },
    sanitation: {
      toiletsAvailable: Number,
      wasteDisposalSystem: Boolean
    },
    internetConnectivity: {
      available: Boolean,
      networkProviders: [String],
      publicWifiSpots: Number
    }
  },

  employmentStatus: {
    employed: Number,
    unemployed: Number
  },

  casteDistribution: {
    SC: Number,
    ST: Number,
    OBC: Number,
    General: Number,
    EWS: Number
  },

  sexRatio: Number, // females per 1000 males
  gramRemarks: String, // summary or remarks written by Gram Sabha

  officer: { type: mongoose.Schema.Types.ObjectId, ref: "Officer" }
}, { timestamps: true });

module.exports = mongoose.model("GramSurvey", gramSurveySchema);
