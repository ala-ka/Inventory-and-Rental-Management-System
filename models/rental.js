const mongoose = require('mongoose');
const Joi = require('joi');

const rentalSchema = new mongoose.Schema({
  client: { 
    type: new mongoose.Schema({
      name: { type: String, required: true, minlength: 5, maxlength: 50 },
      isPremium: { type: Boolean, default: false },
      phone: { type: String, required: true, minlength: 5, maxlength: 50 }
    }),  
    required: true
  },
  item: {
    type: new mongoose.Schema({
      name: { type: String, required: true, trim: true, minlength: 3, maxlength: 255 },
      dailyRate: { type: Number, required: true, min: 0, max: 255 }
    }),
    required: true
  },
  dateOut: { type: Date, required: true, default: Date.now },
  dateReturned: { type: Date },
  rentalFee: { type: Number, min: 0 }
});

rentalSchema.statics.lookup = function(clientId, itemId) {
  return this.findOne({
    'client._id': clientId,
    'item._id': itemId
  });
}

const Rental = mongoose.model('Rental', rentalSchema);

function validateRental(rental) {
  const schema = {
    clientId: Joi.objectId().required(),
    itemId: Joi.objectId().required()
  };

  return Joi.validate(rental, schema);
}

module.exports.Rental = Rental;
module.exports.validateRental = validateRental;