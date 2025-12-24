const mongoose = require('mongoose');
const Joi = require('joi');

const Client = mongoose.model('Client', new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 5,
    maxlength: 50
  },
  isPremium: {
    type: Boolean,
    default: false
  },
  phone: {
    type: String,
    required: true,
    minlength: 5,
    maxlength: 50
  }
}));

function validateClient(client) {
  const schema = {
    name: Joi.string().min(5).max(50).required(),
    phone: Joi.string().min(5).max(50).required(),
    isPremium: Joi.boolean()
  };

  return Joi.validate(client, schema);
}

module.exports.Client = Client;
module.exports.validateClient = validateClient;