// routes/rentals.js
const { Rental, validateRental } = require('../models/rental'); 
const { Item } = require('../models/item'); 
const { Client } = require('../models/client');
const validate = require('../middleware/validate');
const mongoose = require('mongoose');
const express = require('express');
const router = express.Router();

// GET all rentals
router.get('/', async (req, res) => {
  const rentals = await Rental.find().sort('-dateOut');
  res.send(rentals);
});

// POST create new rental
router.post('/', validate(validateRental), async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.body.clientId))
    return res.status(400).send('Invalid client');

  const client = await Client.findById(req.body.clientId);
  if (!client) return res.status(400).send('Invalid client.');

  if (!mongoose.Types.ObjectId.isValid(req.body.itemId))
    return res.status(400).send('Invalid item');

  const item = await Item.findById(req.body.itemId);
  if (!item) return res.status(400).send('Invalid item.');

  if (item.stockCount === 0) return res.status(400).send('Item not in stock.');

  let rental = new Rental({ 
    client: {
      _id: client._id,
      name: client.name, 
      phone: client.phone,
      isPremium: client.isPremium
    },
    item: {
      _id: item._id,
      name: item.name,
      dailyRate: item.dailyRate
    }
  });

  rental = await rental.save();

  item.stockCount--;
  await item.save();
  
  res.send(rental);
});

// GET single rental by ID
router.get('/:id', async (req, res) => {
  const rental = await Rental.findById(req.params.id);

  if (!rental) return res.status(404).send('The rental with the given ID was not found.');

  res.send(rental);
});

module.exports = router;
