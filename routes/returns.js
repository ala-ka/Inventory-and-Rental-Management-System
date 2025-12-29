// routes/returns.js
const Joi = require('joi');
const moment = require('moment');
const { Rental } = require('../models/rental');
const { Item } = require('../models/item'); 
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');
const express = require('express');
const router = express.Router();

/**
 * @swagger
 * /api/returns:
 *   post:
 *     summary: Process a rental return
 *     description: Calculates rental fee and updates stockCount. Requires authentication.
 *     tags:
 *       - Returns
 *     security:
 *       - xAuthToken: []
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
 *         description: Processed rental return
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Rental'
 *       400:
 *         description: Return already processed or invalid input
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Rental not found
 */
// POST /api/returns → process return
router.post('/', [auth, validate(validateReturn)], async (req, res) => {
  const { error } = validateReturn(req.body); 
  if (error) return res.status(400).send(error.details[0].message);

  const rental = await Rental.lookup(req.body.clientId, req.body.itemId);
  
  if(!rental) return res.status(404).send('Rental not found.');
  if(rental.dateReturned) return res.status(400).send('Return already processed.');

  rental.dateReturned = new Date();
  const rentalDays = moment().diff(rental.dateOut, 'days');
  rental.rentalFee = rentalDays * rental.item.dailyRate;
  await rental.save();  

  await Item.updateMany({ _id: req.body.itemId }, { $inc: { stockCount: 1 } });

  return res.status(200).send(rental);
});

// Validation function
function validateReturn(req) {
  const schema = {
    clientId: Joi.objectId().required(),
    itemId: Joi.objectId().required()
  };
  return Joi.validate(req, schema);
}

module.exports = router;
