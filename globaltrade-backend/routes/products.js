const express = require('express');
const router = express.Router();
const db = require('../config/db'); // Import the database connection pool
const authMiddleware = require('../middleware/authMiddleware');

// Middleware to check for admin role
const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Forbidden: Admins only' });
  }
};

// GET /api/products - Return all products from the database
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM products');

    // Return products as JSON, ensure it's always an array
    res.json({
      success: true,
      data: Array.isArray(rows) ? rows : []
    });
  } catch (error) {
    console.error('Database query error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching products from database',
      data: []
    });
  }
});

// GET /api/products/:id - Get a single product
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT * FROM products WHERE id = ?', [req.params.id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Apply auth and admin middleware to all routes below
router.use(authMiddleware, isAdmin);

// POST /api/products - Create a new product
router.post('/', async (req, res) => {
  const { title, category, region, hsCode, image } = req.body;
  if (!title || !category) {
    return res.status(400).json({ message: 'Title and category are required' });
  }
  try {
    const [result] = await db.execute(
      'INSERT INTO products (title, category, region, hsCode, image) VALUES (?, ?, ?, ?, ?)',
      [title, category, region, hsCode, image]
    );
    res.status(201).json({ id: result.insertId, title, category, region, hsCode, image });
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// PUT /api/products/:id - Update a product
router.put('/:id', async (req, res) => {
  const { title, category, region, hsCode, image } = req.body;
  if (!title || !category) {
    return res.status(400).json({ message: 'Title and category are required' });
  }
  try {
    await db.execute(
      'UPDATE products SET title = ?, category = ?, region = ?, hsCode = ?, image = ? WHERE id = ?',
      [title, category, region, hsCode, image, req.params.id]
    );
    res.json({ id: req.params.id, title, category, region, hsCode, image });
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// DELETE /api/products/:id - Delete a product
router.delete('/:id', async (req, res) => {
  try {
    await db.execute('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
