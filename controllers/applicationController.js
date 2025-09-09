const asyncHandler = require('express-async-handler');
const Application = require('../models/Application');
const uploadBuffer = require('../utils/uploadToCloudinary');
const User = require('../models/User');
const Admin = require('../models/Admin');

// student creates an application (draft or submitted)
exports.createApplication = asyncHandler(async (req, res) => {
  const data = req.body;
  data.studentId = req.user._id;
  const app = await Application.create(data);
  res.status(201).json(app);
});

exports.getApplication = asyncHandler(async (req, res) => {
  const app = await Application.findById(req.params.id)
    .populate('studentId','name email')
    .populate('programId')
    .populate('institutionId')
    .populate('intakeId')
    .populate('assignedCounselor', 'name email');
  if (!app) {
    res.status(404);
    throw new Error('Application not found');
  }
  res.json(app);
});

exports.updateApplication = asyncHandler(async (req, res) => {
  const app = await Application.findById(req.params.id);
  if (!app) {
    res.status(404);
    throw new Error('Application not found');
  }
  // only owner student or admin can update
  if (req.userType === 'student' && app.studentId.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Forbidden');
  }
  Object.assign(app, req.body);
  await app.save();
  res.json(app);
});

exports.uploadDocumentToApplication = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('File missing');
  }
  const result = await uploadBuffer(req.file.buffer, 'application-docs');
  const doc = { type: req.body.type || 'other', fileUrl: result.secure_url, verified: false };
  const app = await Application.findByIdAndUpdate(req.params.id, { $push: { submittedDocuments: doc } }, { new: true });
  res.json(app);
});

// admin: list, filter, aggregation
exports.listApplications = asyncHandler(async (req, res) => {
  // Use aggregator example: group by status & count
  const match = {}; // add filters from req.query if any
  const pipeline = [
    { $match: match },
    {
      $lookup: {
        from: 'users',
        localField: 'studentId',
        foreignField: '_id',
        as: 'student'
      }
    },
    { $unwind: { path: '$student', preserveNullAndEmptyArrays: true } },
    {
      $project: {
        programId: 1, institutionId:1, intakeId:1, status:1, 'student.name':1, assignedCounselor:1, createdAt:1
      }
    },
    { $sort: { createdAt: -1 } }
  ];
  const apps = await Application.aggregate(pipeline);
  res.json(apps);
});

exports.assignCounselor = asyncHandler(async (req, res) => {
  const { counselorId } = req.body;
  const app = await Application.findById(req.params.id);
  if (!app) {
    res.status(404);
    throw new Error('Not found');
  }
  const counselor = await Admin.findById(counselorId);
  if (!counselor || counselor.role !== 'counselor') {
    res.status(400);
    throw new Error('Invalid counselor');
  }
  app.assignedCounselor = counselorId;
  await app.save();
  // notify student by email (async)
  const student = await User.findById(app.studentId);
  const { sendMail } = require('../utils/mailer');
  sendMail({ to: student.email, subject: 'Counselor Assigned', text: `A counselor (${counselor.name}) has been assigned to your application.` }).catch(()=>{});
  res.json(app);
});

exports.changeStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const app = await Application.findById(req.params.id);
  if (!app) {
    res.status(404);
    throw new Error('Not found');
  }
  app.status = status;
  await app.save();
  // notify student
  const student = await User.findById(app.studentId);
  const { sendMail } = require('../utils/mailer');
  sendMail({ to: student.email, subject: 'Application Status Updated', text: `Your application status is now: ${status}` }).catch(()=>{});
  res.json(app);
});
