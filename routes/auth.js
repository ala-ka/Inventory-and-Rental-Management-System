// routes/auth.js
const Joi = require('joi');
const bcrypt = require('bcrypt');
const express = require('express');
const router = express.Router();

const validate = require('../middleware/validate');
const { Staff } = require('../models/staff');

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
