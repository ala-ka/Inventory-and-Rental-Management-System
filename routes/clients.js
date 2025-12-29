// routes/clients.js
const { Client, validateClient } = require('../models/client'); 
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const mongoose = require('mongoose');
const express = require('express');
const router = express.Router();


/**
 * @swagger
 * /api/clients:
 *   get:
 *     summary: Get all clients
 *     description: Returns a list of all clients
 *     tags:
 *       - Clients
 *     security: []
 *     responses:
 *       200:
 *         description: List of clients
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Client'
 */
// GET all clients
router.get('/', async (req, res) => {
  const clients = await Client.find().sort('name');
  res.send(clients);
});

/**
 * @swagger
 * /api/clients:
 *   post:
 *     summary: Create a new client
 *     description: Creates a new client
 *     tags:
 *       - Clients
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - phone
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Jane Doe"
 *               isPremium:
 *                 type: boolean
 *                 example: true
 *               phone:
 *                 type: string
 *                 example: "+1234567890"
 *     responses:
 *       200:
 *         description: The newly created client
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Client'
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Access denied
 */
// POST create new client
router.post('/', [auth, validate(validateClient)], async (req, res) => {
  let client = new Client({ 
    name: req.body.name,
    isPremium: req.body.isPremium,
    phone: req.body.phone
  });
  client = await client.save();
  
  res.send(client);
});

/**
 * @swagger
 * /api/clients/{id}:
 *   put:
 *     summary: Update a client
 *     description: Updates a client by ID
 *     tags:
 *       - Clients
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Client ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - phone
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Jane Doe"
 *               isPremium:
 *                 type: boolean
 *                 example: true
 *               phone:
 *                 type: string
 *                 example: "+1234567890"
 *     responses:
 *       200:
 *         description: Updated client
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Client'
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Client not found
 */
// PUT update client
router.put('/:id', [auth, validate(validateClient)], async (req, res) => {
  const client = await Client.findByIdAndUpdate(req.params.id,
    { 
      name: req.body.name,
      isPremium: req.body.isPremium,
      phone: req.body.phone
    }, { new: true });

  if (!client) return res.status(404).send('The client with the given ID was not found.');
  
  res.send(client);
});

/**
 * @swagger
 * /api/clients/{id}:
 *   delete:
 *     summary: Delete a client
 *     description: Deletes a client by ID
 *     tags:
 *       - Clients
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Client ID
 *     responses:
 *       200:
 *         description: Deleted client
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Client'
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Client not found
 */
// DELETE client
router.delete('/:id', auth, async (req, res) => {
  const client = await Client.findByIdAndDelete(req.params.id);

  if (!client) return res.status(404).send('The client with the given ID was not found.');

  res.send(client);
});

/**
 * @swagger
 * /api/clients/{id}:
 *   get:
 *     summary: Get a client by ID
 *     description: Returns a single client by ID
 *     tags:
 *       - Clients
 *     security: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Client data
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Client'
 *       404:
 *         description: Client not found
 */
// GET single client by ID
router.get('/:id', async (req, res) => {
  const client = await Client.findById(req.params.id);

  if (!client) return res.status(404).send('The client with the given ID was not found.');

  res.send(client);
});

module.exports = router; 
