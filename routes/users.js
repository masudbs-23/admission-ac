const express = require('express');
const router = express.Router();
const { protect, authorizeRoles } = require('../middlewares/auth');
const upload = require('../middlewares/multer');
const userController = require('../controllers/userController');

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User profile management endpoints
 */

/**
 * @swagger
 * /api/users/me:
 *   get:
 *     summary: Get current user profile
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/User'
 *                 - type: object
 *                   properties:
 *                     profileCompletion:
 *                       $ref: '#/components/schemas/ProfileCompletion'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/me', protect, userController.getMe);

/**
 * @swagger
 * /api/users/me:
 *   put:
 *     summary: Update current user profile (general)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Doe
 *               phone:
 *                 type: string
 *                 example: +1234567890
 *               dob:
 *                 type: string
 *                 format: date
 *                 example: 1995-01-01
 *               nationality:
 *                 type: string
 *                 example: Bangladeshi
 *               address:
 *                 type: object
 *                 properties:
 *                   country:
 *                     type: string
 *                     example: Bangladesh
 *                   city:
 *                     type: string
 *                     example: Dhaka
 *                   street:
 *                     type: string
 *                     example: 123 Main Street
 *                   zip:
 *                     type: string
 *                     example: 1000
 *     responses:
 *       200:
 *         description: Profile updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/User'
 *                 - type: object
 *                   properties:
 *                     profileCompletion:
 *                       $ref: '#/components/schemas/ProfileCompletion'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put('/me', protect, userController.updateMe);

/**
 * @swagger
 * /api/users/me/profile-completion:
 *   get:
 *     summary: Get profile completion status
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profile completion status retrieved
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 profileCompletion:
 *                   $ref: '#/components/schemas/ProfileCompletion'
 *                 user:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     name:
 *                       type: string
 *                     email:
 *                       type: string
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/me/profile-completion', protect, userController.getProfileCompletion);

/**
 * @swagger
 * /api/users/me/basic-info:
 *   put:
 *     summary: Update basic profile information (including profile image)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Doe
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john@example.com
 *               phone:
 *                 type: string
 *                 example: +1234567890
 *               dob:
 *                 type: string
 *                 format: date
 *                 example: 1995-01-01
 *               nationality:
 *                 type: string
 *                 example: Bangladeshi
 *               address:
 *                 type: string
 *                 example: '{"country":"Bangladesh","city":"Dhaka","street":"123 Main Street","zip":"1000"}'
 *                 description: JSON string of address object
 *               profileImage:
 *                 type: string
 *                 format: binary
 *                 description: Select profile image from device (JPEG, PNG, GIF) - Optional
 *     responses:
 *       200:
 *         description: Basic information updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Basic information updated successfully
 *                 user:
 *                   $ref: '#/components/schemas/User'
 *                 profileCompletion:
 *                   $ref: '#/components/schemas/ProfileCompletion'
 *       400:
 *         description: Bad request - Invalid data or file type
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Image upload failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put('/me/basic-info', protect, upload.single('profileImage'), userController.updateBasicInfo);

/**
 * @swagger
 * /api/users/me/academic-background:
 *   put:
 *     summary: Update academic background
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - academicBackground
 *             properties:
 *               academicBackground:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - level
 *                     - institution
 *                   properties:
 *                     level:
 *                       type: string
 *                       example: Bachelor
 *                     institution:
 *                       type: string
 *                       example: University of Dhaka
 *                     gpa:
 *                       type: string
 *                       example: "3.5"
 *                     year:
 *                       type: number
 *                       example: 2020
 *     responses:
 *       200:
 *         description: Academic background updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Academic background updated successfully
 *                 user:
 *                   $ref: '#/components/schemas/User'
 *                 profileCompletion:
 *                   $ref: '#/components/schemas/ProfileCompletion'
 *       400:
 *         description: Bad request - Invalid academic background data
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put('/me/academic-background', protect, userController.updateAcademicBackground);

/**
 * @swagger
 * /api/users/me/work-experience:
 *   put:
 *     summary: Update work experience
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - workExperience
 *             properties:
 *               workExperience:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     company:
 *                       type: string
 *                       example: Tech Corp
 *                     designation:
 *                       type: string
 *                       example: Software Engineer
 *                     years:
 *                       type: number
 *                       example: 2
 *     responses:
 *       200:
 *         description: Work experience updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Work experience updated successfully
 *                 user:
 *                   $ref: '#/components/schemas/User'
 *                 profileCompletion:
 *                   $ref: '#/components/schemas/ProfileCompletion'
 *       400:
 *         description: Bad request - Invalid work experience data
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put('/me/work-experience', protect, userController.updateWorkExperience);

/**
 * @swagger
 * /api/users/me/documents:
 *   put:
 *     summary: Upload documents from device
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - files
 *               - documentType
 *             properties:
 *               files:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                 description: Select multiple files from device (PDF, DOC, DOCX, JPG, PNG)
 *                 maxItems: 10
 *               documentType:
 *                 type: string
 *                 enum: [transcript, certificate, diploma, passport, ielts, toefl, recommendation, other]
 *                 example: transcript
 *                 description: Type of document being uploaded
 *     responses:
 *       200:
 *         description: Documents uploaded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: 2 document(s) uploaded successfully
 *                 uploadedDocuments:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       type:
 *                         type: string
 *                         example: transcript
 *                       fileUrl:
 *                         type: string
 *                         example: https://cloudinary.com/transcript.pdf
 *                       verified:
 *                         type: boolean
 *                         example: false
 *                       originalName:
 *                         type: string
 *                         example: transcript.pdf
 *                       uploadedAt:
 *                         type: string
 *                         format: date-time
 *                 user:
 *                   $ref: '#/components/schemas/User'
 *                 profileCompletion:
 *                   $ref: '#/components/schemas/ProfileCompletion'
 *       400:
 *         description: Bad request - No files uploaded or missing document type
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: File upload failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put('/me/documents', protect, upload.array('files', 10), userController.updateUploadedDocuments);


router.post('/me/upload', protect, upload.single('file'), userController.uploadDocument);
router.get('/:id/applications', protect, userController.getApplicationsForUser);
router.post('/:id/wishlist/:programId', protect, userController.addToWishlist);
router.delete('/:id/wishlist/:programId', protect, userController.removeFromWishlist);

module.exports = router;
