const mongoose = require('mongoose');

const IntakeSchema = new mongoose.Schema({
  programId: { type: mongoose.Schema.Types.ObjectId, ref: 'Program' },
  startDate: Date,
  applicationDeadline: Date,
  seatsAvailable: Number,
  notes: String
}, { timestamps: true });

module.exports = mongoose.model('Intake', IntakeSchema);
