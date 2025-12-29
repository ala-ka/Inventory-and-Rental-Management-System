// routes/staff.js
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');
const jwt = require('jsonwebtoken');
const config = require('config');
const bcrypt = require('bcrypt');
const _ = require('lodash');
const { Staff, validateStaff } = require('../models/staff');
const express = require('express');
const router = express.Router();

/**
 * @swagger
 * /api/staff/me:
 *   get:
 *     summary: Get current staff info
 *     description: Returns info about the currently logged-in staff. Requires authentication.
 *     tags:
 *       - Staff
 *     security:
 *       - xAuthToken: []
 *     responses:
 *       200:
 *         description: Staff object
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Staff'
 *       401:
 *         description: Unauthorized
 */
// GET /api/staff/me → get current staff info
router.get('/me', auth, async (req, res) => {
  const staff = await Staff.findById(req.user._id).select('-password');
  res.send(staff);
});

/**
 * @swagger
 * /api/staff:
 *   post:
 *     summary: Register a new staff
 *     description: Creates a new staff. Admin authentication required.
 *     tags:
 *       - Staff
 *     security:
 *       - xAuthToken: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Admin User"
 *               email:
 *                 type: string
 *                 example: "admin@example.com"
 *               password:
 *                 type: string
 *                 example: "12345"
 *     responses:
 *       200:
 *         description: The newly created staff
 *         headers:
 *           x-auth-token:
 *             schema:
 *               type: string
 *               description: JWT token for the newly created staff
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Staff'
 *       400:
 *         description: Staff already registered or invalid input
 */
// POST /api/staff → register new staff
router.post('/', validate(validateStaff), async (req, res) => {
  let staff = await Staff.findOne({ email: req.body.email });
  if (staff) return res.status(400).send('Staff already registered.');

  staff = new Staff(_.pick(req.body, ['name', 'email', 'password']));
  const salt = await bcrypt.genSalt(10);
  staff.password = await bcrypt.hash(staff.password, salt);
  await staff.save();

  const token = staff.generateAuthToken();
  res.header('x-auth-token', token).send(_.pick(staff, ['_id', 'name', 'email']));
});

module.exports = router;
