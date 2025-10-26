const express = require('express');
const router = express.Router();
const db = require('../config/db');
const authMiddleware = require('../middleware/authMiddleware');

// Middleware to check for admin role
const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Forbidden: Admins only' });
  }
};

// ROUTE 1: GET /api/blog
// Fetches a list of all blog posts (summary view)
router.get('/', async (req, res) => {
  try {
    const query = `
      SELECT 
        id, title, slug, excerpt, category, author, author_avatar, image_url,
        DATE_FORMAT(published_date, '%b %d, %Y') as date
      FROM blog_posts 
      ORDER BY published_date DESC
    `;
    const [rows] = await db.query(query);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    res.status(500).json({ message: 'Error fetching blog posts' });
  }
});

// ROUTE 2: GET /api/blog/:slug
// Fetches a single blog post by its unique slug
router.get('/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    const query = `
      SELECT 
        id, title, slug, content, category, author, author_avatar, image_url,
        DATE_FORMAT(published_date, '%b %d, %Y') as date
      FROM blog_posts 
      WHERE slug = ?
    `;
    const [rows] = await db.query(query, [slug]);

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Blog post not found' });
    }
    
    res.json(rows[0]);
  } catch (error) {
    console.error('Error fetching blog post:', error);
    res.status(500).json({ message: 'Error fetching blog post' });
  }
});

// Apply auth and admin middleware to all routes below
router.use(authMiddleware, isAdmin);

// POST /api/blog - Create a new blog post
router.post('/', async (req, res) => {
  const { title, slug, excerpt, content, category, author, author_avatar, image_url, published_date } = req.body;
  if (!title || !slug || !content) {
    return res.status(400).json({ message: 'Title, slug, and content are required' });
  }
  try {
    const [result] = await db.execute(
      'INSERT INTO blog_posts (title, slug, excerpt, content, category, author, author_avatar, image_url, published_date) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [title, slug, excerpt, content, category, author, author_avatar, image_url, published_date]
    );
    res.status(201).json({ id: result.insertId, title, slug });
  } catch (error) {
    console.error('Error creating blog post:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// PUT /api/blog/:id - Update a blog post
router.put('/:id', async (req, res) => {
  const { title, slug, excerpt, content, category, author, author_avatar, image_url, published_date } = req.body;
  if (!title || !slug || !content) {
    return res.status(400).json({ message: 'Title, slug, and content are required' });
  }
  try {
    await db.execute(
      'UPDATE blog_posts SET title = ?, slug = ?, excerpt = ?, content = ?, category = ?, author = ?, author_avatar = ?, image_url = ?, published_date = ? WHERE id = ?',
      [title, slug, excerpt, content, category, author, author_avatar, image_url, published_date, req.params.id]
    );
    res.json({ id: req.params.id, title, slug });
  } catch (error) {
    console.error('Error updating blog post:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// DELETE /api/blog/:id - Delete a blog post
router.delete('/:id', async (req, res) => {
  try {
    await db.execute('DELETE FROM blog_posts WHERE id = ?', [req.params.id]);
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting blog post:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
