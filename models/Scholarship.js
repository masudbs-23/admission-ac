const mongoose = require('mongoose');

const ScholarshipSchema = new mongoose.Schema({
  programId: { type: mongoose.Schema.Types.ObjectId, ref: 'Program' },
  name: String,
  description: String,
  amount: { value: Number, currency: String },
  eligibility: String,
  deadline: Date
}, { timestamps: true });

module.exports = mongoose.model('Scholarship', ScholarshipSchema);
