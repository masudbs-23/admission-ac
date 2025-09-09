const mongoose = require('mongoose');

const InstitutionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ['university','college','school'], default: 'university' },
  country: String,
  city: String,
  website: String,
  description: String,
  logoUrl: String,
  programs: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Program' }]
}, { timestamps: true });

module.exports = mongoose.model('Institution', InstitutionSchema);
