const express = require('express');
const router = express.Router();
const { protect, authorizeRoles } = require('../middlewares/auth');
const upload = require('../middlewares/multer');
const controller = require('../controllers/institutionController');

router.get('/', controller.getAllInstitutions);
router.get('/:id', controller.getInstitution);
router.post('/', protect, authorizeRoles('superadmin','admin'), upload.single('logo'), controller.createInstitution);
router.put('/:id', protect, authorizeRoles('superadmin','admin'), upload.single('logo'), controller.updateInstitution);
router.delete('/:id', protect, authorizeRoles('superadmin','admin'), controller.deleteInstitution);

module.exports = router;
