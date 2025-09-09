const mongoose = require('mongoose');

const RequirementSchema = new mongoose.Schema({
  type: String,
  value: String
});

const ProgramSchema = new mongoose.Schema({
  institutionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Institution' },
  name: String,
  level: String,
  fieldOfStudy: String,
  duration: String,
  fees: {
    amount: Number,
    currency: String
  },
  requirements: [RequirementSchema],
  intakes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Intake' }],
  scholarships: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Scholarship' }],
  description: String
}, { timestamps: true });

module.exports = mongoose.model('Program', ProgramSchema);
