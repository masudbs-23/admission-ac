const asyncHandler = require('express-async-handler');
const Institution = require('../models/Institution');
const uploadBuffer = require('../utils/uploadToCloudinary');

exports.getAllInstitutions = asyncHandler(async (req, res) => {
  const list = await Institution.find().populate('programs');
  res.json(list);
});

exports.getInstitution = asyncHandler(async (req, res) => {
  const inst = await Institution.findById(req.params.id).populate('programs');
  if (!inst) {
    res.status(404);
    throw new Error('Institution not found');
  }
  res.json(inst);
});

exports.createInstitution = asyncHandler(async (req, res) => {
  let logoUrl = null;
  if (req.file) {
    const result = await uploadBuffer(req.file.buffer, 'institutions');
    logoUrl = result.secure_url;
  }
  const inst = await Institution.create({ ...req.body, logoUrl });
  res.status(201).json(inst);
});

exports.updateInstitution = asyncHandler(async (req, res) => {
  const inst = await Institution.findById(req.params.id);
  if (!inst) {
    res.status(404);
    throw new Error('Institution not found');
  }
  if (req.file) {
    const result = await uploadBuffer(req.file.buffer, 'institutions');
    req.body.logoUrl = result.secure_url;
  }
  Object.assign(inst, req.body);
  await inst.save();
  res.json(inst);
});

exports.deleteInstitution = asyncHandler(async (req, res) => {
  const inst = await Institution.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted', inst });
});
