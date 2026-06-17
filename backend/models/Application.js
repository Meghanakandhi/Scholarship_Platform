const mongoose = require("mongoose");

const ApplicationSchema = new mongoose.Schema({
  fullName: String,
  email: String,
  phone: String,
  scholarshipName: String,
  educationLevel: String,
  collegeName: String,
  status: {
    type: String,
    default: "Pending"
  },
  appliedDate: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model(
  "Application",
  ApplicationSchema
);