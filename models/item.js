const mongoose = require('mongoose');
const Joi = require('joi');
const { categorySchema } = require('./category');

const Item = mongoose.model('Item', new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    minlength: 3,
    maxlength: 255
  },
  category: {
    type: categorySchema,
    required: true
  },
  stockCount: {
    type: Number,
    required: true,
    min: 0,
    max: 255
  },
  dailyRate: {
    type: Number,
    required: true,
    min: 0,
    max: 255
  }
}));

function validateItem(item) {
  const schema = {
    name: Joi.string().min(3).max(255).required(),
    categoryId: Joi.objectId().required(),
    stockCount: Joi.number().min(0).required(),
    dailyRate: Joi.number().min(0).required()
  };

  return Joi.validate(item, schema);
}

module.exports.Item = Item;
module.exports.validateItem = validateItem;