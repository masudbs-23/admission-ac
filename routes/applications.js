const express = require('express');
const router = express.Router();
const upload = require('../middlewares/multer');
const { protect, authorizeRoles } = require('../middlewares/auth');
const applicationController = require('../controllers/applicationController');

router.post('/', protect, applicationController.createApplication);
router.get('/:id', protect, applicationController.getApplication);
router.put('/:id', protect, applicationController.updateApplication);
router.post('/:id/upload', protect, upload.single('file'), applicationController.uploadDocumentToApplication);

// Admin routes
router.get('/', protect, authorizeRoles('superadmin','admin','counselor'), applicationController.listApplications);
router.post('/:id/assign-counselor', protect, authorizeRoles('superadmin','admin'), applicationController.assignCounselor);
router.post('/:id/change-status', protect, authorizeRoles('superadmin','admin','counselor'), applicationController.changeStatus);

module.exports = router;
