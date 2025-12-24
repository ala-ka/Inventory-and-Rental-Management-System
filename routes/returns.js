// routes/returns.js
const Joi = require('joi');
const moment = require('moment');
const { Rental } = require('../models/rental');
const { Item } = require('../models/item'); 
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');
const express = require('express');
const router = express.Router();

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
