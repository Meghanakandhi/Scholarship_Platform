const mongoose = require("mongoose");

const ScholarshipSchema = new mongoose.Schema({
    title: String,
    provider: String,
    amount: String,
    deadline: String,
    eligibility: String
});

module.exports = mongoose.model("Scholarship", ScholarshipSchema);