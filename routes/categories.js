// routes/categories.js
const validateObjectId = require('../middleware/validateObjectId');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const validate = require('../middleware/validate');
const { Category, validateCategory } = require('../models/category');
const express = require('express');
const router = express.Router();

// GET all categories
router.get('/', async (req, res) => {
  const categories = await Category.find().sort('name');
  res.send(categories);
});

// POST create new category (auth required)
router.post('/', [auth, validate(validateCategory)], async (req, res) => {
  let category = new Category({ name: req.body.name });
  category = await category.save();
  res.send(category);
});

// PUT update category
router.put('/:id', [auth, validateObjectId, validate(validateCategory)], async (req, res) => {
  const category = await Category.findByIdAndUpdate(req.params.id, { name: req.body.name }, { new: true });

  if (!category) return res.status(404).send('The category with the given ID was not found.');
  
  res.send(category);
});

// DELETE category
router.delete('/:id', [auth, admin, validateObjectId], async (req, res) => {
  const category = await Category.findByIdAndDelete(req.params.id);

  if (!category) return res.status(404).send('The category with the given ID was not found.');

  res.send(category);
});

// GET single category by ID
router.get('/:id', validateObjectId, async (req, res) => {
  const category = await Category.findById(req.params.id);

  if (!category) return res.status(404).send('The category with the given ID was not found.');

  res.send(category);
});

module.exports = router;
