// routes/auth.js
const Joi = require('joi');
const bcrypt = require('bcrypt');
const express = require('express');
const router = express.Router();

const validate = require('../middleware/validate');
const { Staff } = require('../models/staff');

/**
 * @swagger
 * /api/auth:
 *   post:
 *     summary: Login staff and return JWT
 *     description: Authenticates staff using email and password and returns a JWT token.
 *     tags:
 *       - Auth
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: admin@example.com
 *               password:
 *                 type: string
 *                 example: 12345
 *     responses:
 *       200:
 *         description: Successful login
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LoginResponse'
 *       400:
 *         description: Invalid email or password
 */
// POST /api/auth  → Login
router.post('/', validate(validateAuth), async (req, res) => {
  const staff = await Staff.findOne({ email: req.body.email });
  if (!staff) return res.status(400).send('Invalid email or password.');

  const validPassword = await bcrypt.compare(req.body.password, staff.password);
  if (!validPassword) return res.status(400).send('Invalid email or password.');

  const token = staff.generateAuthToken();
  res.send(token);
});

// Validation function for login
function validateAuth(req) {
  const schema = {
    email: Joi.string().min(5).max(255).required().email(),
    password: Joi.string().min(5).max(255).required()
  };
  return Joi.validate(req, schema);
}

module.exports = router;
