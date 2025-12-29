// routes/items.js
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const validate = require('../middleware/validate');
const { Item, validateItem } = require('../models/item');
const { Category } = require('../models/category');
const express = require('express');
const router = express.Router();

/**
 * @swagger
 * /api/items:
 *   get:
 *     summary: Get all items
 *     description: Returns a list of all items, sorted by name
 *     tags:
 *       - Items
 *     security: []
 *     responses:
 *       200:
 *         description: List of items
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Item'
 *       404:
 *         description: Items not found
 */
// GET all items
router.get('/', async (req, res) => {
  const items = await Item.find().sort('name');
  res.send(items);
});

/**
 * @swagger
 * /api/items:
 *   post:
 *     summary: Create a new item
 *     description: Creates a new item. Validation required for category and fields.
 *     tags:
 *       - Items
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - categoryId
 *               - stockCount
 *               - dailyRate
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Laptop"
 *               categoryId:
 *                 type: string
 *                 example: "64ffb1c2a3f4a2b1c2d3e4f5"
 *               stockCount:
 *                 type: integer
 *                 example: 10
 *               dailyRate:
 *                 type: number
 *                 example: 50
 *     responses:
 *       200:
 *         description: The newly created item
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Item'
 *       400:
 *         description: Invalid input or category
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Access denied
 */
// POST create new item
router.post('/', [auth, admin, validate(validateItem)], async (req, res) => {
  const category = await Category.findById(req.body.categoryId);
  if (!category) return res.status(400).send('Invalid category.');

  let item = new Item({ 
    name: req.body.name,
    category: {
      _id: category._id,
      name: category.name
    },
    stockCount: req.body.stockCount,
    dailyRate: req.body.dailyRate
  });
  item = await item.save();
  
  res.send(item);
});


/**
 * @swagger
 * /api/items/{id}:
 *   put:
 *     summary: Update an item
 *     description: Updates an item by ID. Validation required.
 *     tags:
 *       - Items
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Item ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - categoryId
 *               - stockCount
 *               - dailyRate
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Laptop"
 *               categoryId:
 *                 type: string
 *                 example: "64ffb1c2a3f4a2b1c2d3e4f5"
 *               stockCount:
 *                 type: integer
 *                 example: 10
 *               dailyRate:
 *                 type: number
 *                 example: 50
 *     responses:
 *       200:
 *         description: Updated item
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Item'
 *       400:
 *         description: Invalid input or category
 *       401:
 *         description: Unauthorized
 *       403:
 *        description: Access denied
 *       404:
 *         description: Item not found
 */
// PUT update item
router.put('/:id', [auth, admin, validate(validateItem)], async (req, res) => {
  const category = await Category.findById(req.body.categoryId);
  if (!category) return res.status(400).send('Invalid category.');

  const item = await Item.findByIdAndUpdate(req.params.id,
    { 
      name: req.body.name,
      category: {
        _id: category._id,
        name: category.name
      },
      stockCount: req.body.stockCount,
      dailyRate: req.body.dailyRate
    }, { new: true });

  if (!item) return res.status(404).send('The item with the given ID was not found.');
  
  res.send(item);
});

/**
 * @swagger
 * /api/items/{id}:
 *   delete:
 *     summary: Delete an item
 *     description: Deletes an item by ID
 *     tags:
 *       - Items
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Item ID
 *     responses:
 *       200:
 *         description: Deleted item
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Item'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Access denied
 *       404:
 *         description: Item not found
 */
// DELETE item
router.delete('/:id', [auth, admin], async (req, res) => {
  const item = await Item.findByIdAndDelete(req.params.id);

  if (!item) return res.status(404).send('The item with the given ID was not found.');

  res.send(item);
});

/**
 * @swagger
 * /api/items/{id}:
 *   get:
 *     summary: Get an item by ID
 *     description: Returns a single item by ID
 *     tags:
 *       - Items
 *     security: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Item ID
 *     responses:
 *       200:
 *         description: Item object
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Item'
 *       404:
 *         description: Item not found
 */
// GET single item by ID
router.get('/:id', async (req, res) => {
  const item = await Item.findById(req.params.id);

  if (!item) return res.status(404).send('The item with the given ID was not found.');

  res.send(item);
});

module.exports = router;
