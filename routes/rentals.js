// routes/rentals.js
const { Rental, validateRental } = require('../models/rental'); 
const { Item } = require('../models/item'); 
const { Client } = require('../models/client');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const mongoose = require('mongoose');
const express = require('express');
const router = express.Router();

/**
 * @swagger
 * /api/rentals:
 *   get:
 *     summary: Get all rentals
 *     description: Returns a list of all rentals, sorted by dateOut descending
 *     tags:
 *       - Rentals
 *     responses:
 *       200:
 *         description: List of rentals
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Rental'
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Rentals not found
 */
// GET all rentals
router.get('/', [auth], async (req, res) => {
  const rentals = await Rental.find().sort('-dateOut');
  res.send(rentals);
});


/**
 * @swagger
 * /api/rentals:
 *   post:
 *     summary: Create a new rental
 *     description: Creates a new rental. Validates clientId and itemId, checks item stock.
 *     tags:
 *       - Rentals
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - clientId
 *               - itemId
 *             properties:
 *               clientId:
 *                 type: string
 *                 example: "64ffb1c2a3f4a2b1c2d3e4f5"
 *               itemId:
 *                 type: string
 *                 example: "6500a1b2c3d4e5f678901234"
 *     responses:
 *       200:
 *         description: The newly created rental
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Rental'
 *       400:
 *         description: Invalid client, item, or out-of-stock
 *       401:
 *         description: Unauthorized
 */
// POST create new rental
router.post('/', [auth, validate(validateRental)], async (req, res) => {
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


/**
 * @swagger
 * /api/rentals/{id}:
 *   get:
 *     summary: Get rental by ID
 *     description: Returns a single rental by ID
 *     tags:
 *       - Rentals
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Rental ID
 *     responses:
 *       200:
 *         description: Rental object
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Rental'
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Rental not found
 */
// GET single rental by ID
router.get('/:id', [auth], async (req, res) => {
  const rental = await Rental.findById(req.params.id);

  if (!rental) return res.status(404).send('The rental with the given ID was not found.');

  res.send(rental);
});

module.exports = router;
