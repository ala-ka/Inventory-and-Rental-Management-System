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

// GET /api/staff/me → get current staff info
router.get('/me', auth, async (req, res) => {
  const staff = await Staff.findById(req.user._id).select('-password');
  res.send(staff);
});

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
