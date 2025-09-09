const express = require('express');
const router = express.Router();
const { protect, authorizeRoles } = require('../middlewares/auth');
const controller = require('../controllers/programController');

router.get('/', controller.getPrograms);
router.get('/:id', controller.getProgram);
router.post('/', protect, authorizeRoles('superadmin','admin'), controller.createProgram);
router.put('/:id', protect, authorizeRoles('superadmin','admin'), controller.updateProgram);
router.delete('/:id', protect, authorizeRoles('superadmin','admin'), controller.deleteProgram);

module.exports = router;
