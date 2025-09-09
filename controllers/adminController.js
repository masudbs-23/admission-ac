const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Admin = require('../models/Admin');
const Application = require('../models/Application');
const Institution = require('../models/Institution');
const Program = require('../models/Program');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');

exports.dashboardStats = asyncHandler(async (req, res) => {
  // Example aggregator: applications by status
  const appByStatus = await Application.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } }
  ]);

  const studentsByCountry = await User.aggregate([
    { $group: { _id: '$address.country', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);

  const topPrograms = await Application.aggregate([
    { $group: { _id: '$programId', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 10 },
    {
      $lookup: {
        from: 'programs',
        localField: '_id',
        foreignField: '_id',
        as: 'program'
      }
    },
    { $unwind: { path: '$program', preserveNullAndEmptyArrays: true } },
    { $project: { count:1, 'program.name':1, 'program.fieldOfStudy':1 } }
  ]);

  res.json({ appByStatus, studentsByCountry, topPrograms });
});

exports.listStudents = asyncHandler(async (req, res) => {
  const students = await User.find().select('-passwordHash').limit(100);
  res.json(students);
});

exports.getStudent = asyncHandler(async (req, res) => {
  const student = await User.findById(req.params.id).select('-passwordHash');
  if (!student) { res.status(404); throw new Error('Not found'); }
  res.json(student);
});

exports.verifyStudentDocument = asyncHandler(async (req, res) => {
  const { studentId, docIndex } = req.body;
  const student = await User.findById(studentId);
  if (!student) { res.status(404); throw new Error('Student not found'); }
  if (!student.uploadedDocuments[docIndex]) {
    res.status(400); throw new Error('Document not found');
  }
  student.uploadedDocuments[docIndex].verified = true;
  await student.save();
  res.json(student);
});

exports.createCounselor = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    res.status(400); throw new Error('Missing fields');
  }
  const exists = await Admin.findOne({ email });
  if (exists) { res.status(400); throw new Error('Email exists'); }
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(password, salt);
  const counselor = await Admin.create({ name, email, passwordHash, role: 'counselor', permissions: ['manage_applications'] });
  res.status(201).json(counselor);
});
