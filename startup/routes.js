const express = require('express');
const categories = require('../routes/categories');
const clients = require('../routes/clients');
const items = require('../routes/items');
const rentals = require('../routes/rentals');
const returns = require('../routes/returns');
const staff = require('../routes/staffs');
const auth = require('../routes/auth');
const error = require('../middleware/error');

module.exports = function(app) {
  app.use(express.json());
  
  app.use('/api/categories', categories);
  app.use('/api/clients', clients);
  app.use('/api/items', items);
  app.use('/api/rentals', rentals);
  app.use('/api/returns', returns);
  app.use('/api/staffs', staff);
  app.use('/api/auth', auth);

  app.use(error);
}
