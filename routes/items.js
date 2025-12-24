// routes/items.js
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');
const { Item, validateItem } = require('../models/item');
const { Category } = require('../models/category');
const express = require('express');
const router = express.Router();

// GET all items
router.get('/', async (req, res) => {
  const items = await Item.find().sort('name');
  res.send(items);
});

// POST create new item
router.post('/', validate(validateItem), async (req, res) => {
  const category = await Category.findById(req.body.categoryId);
  if (!category) return res.status(400).send('Invalid category.');

  let item = new Item({ 
    name: req.body.name,
    category: {
      _id: category._id,
      name: category.name
    },
    stockCount: req.body.stockCount,
    dailyRate: req.body.dailyRate
  });
  item = await item.save();
  
  res.send(item);
});

// PUT update item
router.put('/:id', validate(validateItem), async (req, res) => {
  const category = await Category.findById(req.body.categoryId);
  if (!category) return res.status(400).send('Invalid category.');

  const item = await Item.findByIdAndUpdate(req.params.id,
    { 
      name: req.body.name,
      category: {
        _id: category._id,
        name: category.name
      },
      stockCount: req.body.stockCount,
      dailyRate: req.body.dailyRate
    }, { new: true });

  if (!item) return res.status(404).send('The item with the given ID was not found.');
  
  res.send(item);
});

// DELETE item
router.delete('/:id', async (req, res) => {
  const item = await Item.findByIdAndDelete(req.params.id);

  if (!item) return res.status(404).send('The item with the given ID was not found.');

  res.send(item);
});

// GET single item by ID
router.get('/:id', async (req, res) => {
  const item = await Item.findById(req.params.id);

  if (!item) return res.status(404).send('The item with the given ID was not found.');

  res.send(item);
});

module.exports = router;
