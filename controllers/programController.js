const asyncHandler = require('express-async-handler');
const Program = require('../models/Program');
const Institution = require('../models/Institution');

exports.getPrograms = asyncHandler(async (req, res) => {
  const programs = await Program.find().populate('institutionId').populate('intakes').populate('scholarships');
  res.json(programs);
});

exports.getProgram = asyncHandler(async (req, res) => {
  const program = await Program.findById(req.params.id).populate('intakes').populate('scholarships');
  if (!program) {
    res.status(404);
    throw new Error('Program not found');
  }
  res.json(program);
});

exports.createProgram = asyncHandler(async (req, res) => {
  const { institutionId } = req.body;
  const program = await Program.create(req.body);
  if (institutionId) {
    await Institution.findByIdAndUpdate(institutionId, { $push: { programs: program._id } });
  }
  res.status(201).json(program);
});

exports.updateProgram = asyncHandler(async (req, res) => {
  const program = await Program.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(program);
});

exports.deleteProgram = asyncHandler(async (req, res) => {
  const program = await Program.findByIdAndDelete(req.params.id);
  // remove from institution
  if (program && program.institutionId) {
    await Institution.findByIdAndUpdate(program.institutionId, { $pull: { programs: program._id } });
  }
  res.json({ message: 'deleted', program });
});
