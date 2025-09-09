const mongoose = require('mongoose');

const SubmittedDoc = new mongoose.Schema({
  type: String,
  fileUrl: String,
  verified: { type: Boolean, default: false }
});

const ApplicationSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  programId: { type: mongoose.Schema.Types.ObjectId, ref: 'Program' },
  institutionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Institution' },
  intakeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Intake' },
  status: { type: String, enum: ['draft','submitted','in_review','accepted','rejected','needs_more_docs'], default: 'draft' },
  submittedDocuments: [SubmittedDoc],
  notes: String,
  assignedCounselor: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' }
}, { timestamps: true });

module.exports = mongoose.model('Application', ApplicationSchema);
