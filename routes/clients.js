// routes/clients.js
const { Client, validateClient } = require('../models/client'); 
const validate = require('../middleware/validate');
const mongoose = require('mongoose');
const express = require('express');
const router = express.Router();

// GET all clients
router.get('/', async (req, res) => {
  const clients = await Client.find().sort('name');
  res.send(clients);
});

// POST create new client
router.post('/', validate(validateClient), async (req, res) => {
  let client = new Client({ 
    name: req.body.name,
    isPremium: req.body.isPremium,
    phone: req.body.phone
  });
  client = await client.save();
  
  res.send(client);
});

// PUT update client
router.put('/:id', validate(validateClient), async (req, res) => {
  const client = await Client.findByIdAndUpdate(req.params.id,
    { 
      name: req.body.name,
      isPremium: req.body.isPremium,
      phone: req.body.phone
    }, { new: true });

  if (!client) return res.status(404).send('The client with the given ID was not found.');
  
  res.send(client);
});

// DELETE client
router.delete('/:id', async (req, res) => {
  const client = await Client.findByIdAndDelete(req.params.id);

  if (!client) return res.status(404).send('The client with the given ID was not found.');

  res.send(client);
});

// GET single client by ID
router.get('/:id', async (req, res) => {
  const client = await Client.findById(req.params.id);

  if (!client) return res.status(404).send('The client with the given ID was not found.');

  res.send(client);
});

module.exports = router; 
